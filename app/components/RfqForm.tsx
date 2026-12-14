"use client";

import { useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import { SITE, SUPPLY_OPTIONS } from "../content";
import { ArrowIcon, UploadIcon } from "./Icons";

const MAX_FILES = 2;
const MAX_BYTES = 10 * 1024 * 1024; // per file
const ACCEPT = ".pdf,.png,.jpg,.jpeg,.webp,.dwg,.dxf,.step,.stp,.zip";
const EXTENSIONS = ACCEPT.split(",");

type Status = "idle" | "sending" | "sent" | "fallback";

/** The Google Apps Script web app (google-apps-script/Code.gs). Set at build time; without it, sends fall back to email. */
const RFQ_ENDPOINT = process.env.NEXT_PUBLIC_RFQ_ENDPOINT ?? "";

const FIELDS = ["name", "company", "email", "phone", "part", "quantity", "material", "supply", "inspection", "message"];

function toBase64(f: File) {
  return new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(f);
  });
}

/** Apps Script can't read multipart uploads, so the attachments travel as base64 inside JSON.
 *  Sent as text/plain so the browser makes a simple request (Apps Script doesn't answer CORS preflights). */
async function sendRfq(data: FormData, attachments: File[], elapsedMs: number) {
  if (!RFQ_ENDPOINT) throw new Error("no endpoint");
  const files = await Promise.all(
    attachments.map(async (f) => ({ name: f.name, type: f.type || "application/octet-stream", data: await toBase64(f) })),
  );
  const fields = Object.fromEntries(FIELDS.map((k) => [k, String(data.get(k) ?? "").trim()]));
  const res = await fetch(RFQ_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...fields, website: String(data.get("website") ?? ""), elapsedMs, files }),
  });
  const json = (await res.json()) as { ok?: boolean; rfq?: string };
  if (!json.ok || !json.rfq) throw new Error("not saved");
  return json.rfq;
}

function fmtSize(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function demoRfq() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  return `RFQ-${yy}${mm}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
}

/** If a send fails (or no endpoint is set), the buyer's email app opens instead, so no enquiry is lost. */
function mailtoFrom(data: FormData) {
  const line = (k: string, label: string) => `${label}: ${String(data.get(k) ?? "").trim() || "-"}`;
  const body = [
    line("name", "Name"),
    line("company", "Company"),
    line("email", "Email"),
    line("phone", "Phone / WhatsApp"),
    line("part", "Part name or drawing reference"),
    line("quantity", "Quantity or annual volume"),
    line("material", "Material grade"),
    line("supply", "Supply condition"),
    line("inspection", "Inspection requirements"),
    line("message", "Message"),
    "",
    "Please attach your files (drawings, specs) before sending.",
  ].join("\n");
  return `mailto:${SITE.email}?subject=${encodeURIComponent("RFQ for Amforge India")}&body=${encodeURIComponent(body)}`;
}

export function RfqForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [rfq, setRfq] = useState("");
  const [sentTo, setSentTo] = useState({ email: "", phone: "" });
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  /** Adds picked or dropped files to the list: up to MAX_FILES, MAX_BYTES each. Anything left out is explained. */
  function addFiles(incoming: File[]) {
    if (fileRef.current) fileRef.current.value = "";
    const next = [...files];
    const problems: string[] = [];
    for (const f of incoming) {
      if (next.some((x) => x.name === f.name && x.size === f.size)) continue;
      const ext = f.name.slice(f.name.lastIndexOf(".")).toLowerCase();
      if (!EXTENSIONS.includes(ext)) {
        problems.push(`${f.name} isn't a PDF, image, CAD or ZIP file.`);
      } else if (f.size > MAX_BYTES) {
        problems.push(`${f.name} is ${fmtSize(f.size)}: each file can be up to 10 MB.`);
      } else if (next.length >= MAX_FILES) {
        problems.push(`Up to ${MAX_FILES} files: ${f.name} wasn't added.`);
      } else {
        next.push(f);
      }
    }
    setFiles(next);
    setFileError(problems.length ? `${problems.join(" ")} Email anything else to ${SITE.email}.` : "");
  }

  function onDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragging(false);
    addFiles(Array.from(e.dataTransfer.files ?? []));
  }

  function removeFile(i: number) {
    setFiles(files.filter((_, j) => j !== i));
    setFileError("");
  }

  const full = files.length >= MAX_FILES;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    emailRef.current?.setCustomValidity(email || phone ? "" : "Add an email address or a phone / WhatsApp number.");
    if (!form.reportValidity()) return;

    const finish = (no: string) => {
      setRfq(no);
      setSentTo({ email, phone });
      setStatus("sent");
      requestAnimationFrame(() => doneRef.current?.focus());
    };

    if (new URLSearchParams(window.location.search).has("demo")) return finish(demoRfq());

    setStatus("sending");
    try {
      finish(await sendRfq(data, files, Date.now() - startedAt.current));
    } catch {
      setStatus("fallback");
      window.location.href = mailtoFrom(data);
    }
  }

  if (status === "sent") {
    return (
      <div className="rfq-card rfq-done" role="status" aria-live="polite">
        <p className="kicker kicker--ink">Request received</p>
        <h3 ref={doneRef} tabIndex={-1} className="rfq-done__no">
          {rfq}
        </h3>
        <p>
          {sentTo.email ? (
            <>
              A copy is on its way to <strong>{sentTo.email}</strong>.{" "}
            </>
          ) : null}
          Our sales team will reply by {sentTo.email ? "email" : "phone"}
          {sentTo.phone ? " or WhatsApp" : ""}. Quote this RFQ number in any follow-up.
        </p>
        <button type="button" className="btn btn--ink" onClick={() => { setStatus("idle"); setFiles([]); setFileError(""); }}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="rfq-card" onSubmit={onSubmit} noValidate={false}>
      <div className="rfq-card__head">
        <span>RFQ · Request for quotation</span>
        <span>Fields marked * are required</span>
      </div>

      <div className="rfq-grid">
        <label className="field">
          <span>Your name *</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Company *</span>
          <input name="company" autoComplete="organization" required />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            ref={emailRef}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            onInput={(e) => e.currentTarget.setCustomValidity("")}
          />
        </label>
        <label className="field">
          <span>Phone / WhatsApp</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            onInput={() => emailRef.current?.setCustomValidity("")}
          />
        </label>
        <p className="field-note">Email or phone: one is enough. With an email you get a copy of your request.</p>

        <label className="field field--wide">
          <span>Part name or drawing reference *</span>
          <input name="part" required placeholder="e.g. Casing head, DWG 1042 Rev B" />
        </label>
        <label className="field">
          <span>Quantity or annual volume *</span>
          <input name="quantity" required placeholder="e.g. 50 pcs, or 400 pcs / year" />
        </label>
        <label className="field">
          <span>Material grade</span>
          <input name="material" placeholder="e.g. F316L, AISI 4130" />
        </label>

        <fieldset className="field field--wide seg">
          <legend>Supply condition</legend>
          <div className="seg__opts">
            {SUPPLY_OPTIONS.map((o) => (
              <label key={o} className="seg__opt">
                <input type="radio" name="supply" value={o} />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="field field--wide">
          <span>Inspection requirements</span>
          <input name="inspection" placeholder="e.g. EN 10204 3.1, UT, TPI" />
        </label>

        <div className="field field--wide">
          <span id="files-label">RFQ attachment</span>
          <label
            className={`drop ${dragging ? "is-drag" : ""} ${full ? "is-full" : ""}`}
            onDragOver={(e) => { e.preventDefault(); if (!full) setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            <input
              ref={fileRef}
              type="file"
              multiple
              accept={ACCEPT}
              disabled={full}
              aria-labelledby="files-label"
              aria-describedby="files-help"
              onChange={(e) => addFiles(Array.from(e.currentTarget.files ?? []))}
            />
            <UploadIcon className="drop__icon" />
            {full ? (
              <span className="drop__text">
                <strong>{MAX_FILES} files added</strong>
                <span className="drop__or">: remove one to swap it</span>
              </span>
            ) : (
              <span className="drop__text">
                <strong>{files.length ? "Add another file" : "Add your files"}</strong>
                <span className="drop__or"> or drop {files.length ? "it" : "them"} here</span>
              </span>
            )}
          </label>
          {files.length ? (
            <ul className="file-list" aria-label="Attached files">
              {files.map((f, i) => (
                <li key={`${f.name}-${f.size}`}>
                  <span>
                    <strong>{f.name}</strong> · {fmtSize(f.size)}
                  </span>
                  <button type="button" className="linklike" aria-label={`Remove ${f.name}`} onClick={() => removeFile(i)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <span id="files-help" className="field-help">
            Up to {MAX_FILES} files, 10 MB each: PDF, image, CAD (DWG, DXF, STEP) or ZIP.
          </span>
          {fileError ? <span className="field-error" role="alert">{fileError}</span> : null}
        </div>

        <label className="hp" aria-hidden="true">
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>

        <label className="field field--wide">
          <span>Message</span>
          <textarea name="message" rows={3} placeholder="Delivery schedule, target price, anything else" />
        </label>
      </div>

      <div className="rfq-card__foot">
        <button type="submit" className="btn btn--ink btn--lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send request"}
          <ArrowIcon className="btn__icon" />
        </button>
        <p>You get an RFQ number straight away.</p>
      </div>
      {status === "fallback" ? (
        <p className="field-error" role="alert">
          Your email app should open with these details filled in. Please attach your files before sending.
          Nothing opened? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      ) : null}
    </form>
  );
}
