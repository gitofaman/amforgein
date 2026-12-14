"use client";

import { useEffect, useRef, useState } from "react";
import { NAV, SITE } from "../content";
import { ArrowIcon, PhoneIcon } from "./Icons";

/** Phones and tablets (≤900px, where the header nav is hidden): hamburger button + drop-down menu under the header. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      btnRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !btnRef.current?.contains(t)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="menu-btn__bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div id="mobile-menu" ref={panelRef} className={`mobile-menu ${open ? "is-open" : ""}`} inert={!open}>
        <div className="wrap">
          <nav aria-label="Menu" className="mobile-menu__nav">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={close}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu__cta">
            <a className="btn btn--ink btn--lg" href="#quote" onClick={close}>
              Request a quote
              <ArrowIcon className="btn__icon" />
            </a>
            <a className="btn btn--lg mobile-menu__phone" href={SITE.phoneHref}>
              <PhoneIcon className="btn__icon" />
              {SITE.phoneDisplay}
            </a>
          </div>
          <p className="mobile-menu__mail">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </div>
    </>
  );
}
