import type { Metadata } from "next";
import { Lockup, MarkA, MarkB } from "../components/Logo";
import { SITE } from "../content";
import "./logo-options.css";

export const metadata: Metadata = {
  title: "Amforge India · Logo options",
  robots: { index: false, follow: false },
};

const OPTIONS = [
  {
    v: "a" as const,
    name: "Option A · Parting line",
    idea: "The letter A cut like the two halves of a forging die, split at the parting line. Bold and industrial. It reads clearly even at the size of a browser tab.",
    Mark: MarkA,
  },
  {
    v: "b" as const,
    name: "Option B · Centre mark",
    idea: "A forged ring with the centre-lines from an engineering drawing. Precise and calm, like the drawings Amforge works from every day.",
    Mark: MarkB,
  },
];

export default function LogoOptions() {
  return (
    <main className="lo">
      <header className="lo__head wrap">
        <p className="kicker kicker--ink">Amforge India · Logo options · Draft 1</p>
        <h1>Two logo options</h1>
        <p className="lead">
          Each option is shown where it will be used: the website, the browser tab, the WhatsApp profile and a quotation
          letterhead. Pick one, or mix them (for example the mark from A with the name style from B).
        </p>
      </header>

      {OPTIONS.map(({ v, name, idea, Mark }) => (
        <section key={v} className="lo__opt wrap" aria-labelledby={`opt-${v}`}>
          <div className="lo__title">
            <h2 id={`opt-${v}`}>{name}</h2>
            <p>{idea}</p>
          </div>

          <div className="lo__row lo__row--2">
            <div className="lo__panel lo__panel--dark">
              <Lockup variant={v} className="lockup--xl" />
            </div>
            <div className="lo__panel lo__panel--light">
              <Lockup variant={v} className="lockup--xl lockup--light" />
            </div>
          </div>

          <div className="lo__panel lo__panel--site">
            <span className="lo__label">On the website</span>
            <div className="lo__bar">
              <Lockup variant={v} className="lockup--light" />
              <span className="lo__nav">Products · Capabilities · Quality · Contact</span>
              <span className="btn btn--ink btn--sm">Request a quote</span>
            </div>
          </div>

          <div className="lo__row lo__row--3">
            <div className="lo__panel lo__panel--light lo__panel--col">
              <span className="lo__label">Browser tab</span>
              <div className="lo__tab">
                <span className="lo__fav">
                  <Mark className="lo__fav-mark" />
                </span>
                <span>Amforge India | Steel Forgings</span>
              </div>
              <div className="lo__sizes">
                {[16, 32, 48].map((s) => (
                  <span key={s} className="lo__size">
                    <span className="lo__fav" style={{ width: s, height: s, borderRadius: s / 5 }}>
                      <Mark className="lo__fav-mark" />
                    </span>
                    {s}px
                  </span>
                ))}
              </div>
            </div>

            <div className="lo__panel lo__panel--light lo__panel--col">
              <span className="lo__label">WhatsApp profile</span>
              <div className="lo__wa">
                <span className="lo__dp">
                  <Mark className="lo__dp-mark" />
                </span>
                <span className="lo__wa-text">
                  <strong>Amforge India</strong>
                  <span>Business account</span>
                </span>
              </div>
            </div>

            <div className="lo__panel lo__panel--white lo__panel--col">
              <span className="lo__label">One colour (stamps, faxes, engraving)</span>
              <Lockup variant={v} className="lockup--xl lockup--mono" />
            </div>
          </div>

          <div className="lo__panel lo__panel--paper">
            <span className="lo__label">Quotation / letterhead</span>
            <div className="lo__letter">
              <div className="lo__letter-top">
                <Lockup variant={v} className="lockup--light" />
                <div className="lo__letter-meta">
                  <span>QUOTATION</span>
                  <span>RFQ-2612-0427 · 10 Dec 2026</span>
                </div>
              </div>
              <div className="lo__letter-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="lo__letter-foot">
                {SITE.email} · {SITE.phoneDisplay} · {SITE.city} · Forge shop: {SITE.works}
              </div>
            </div>
          </div>
        </section>
      ))}

      <footer className="lo__foot wrap">
        <p className="fine">
          Draft for review. After you choose, the final files are made for the website, browser tab, WhatsApp, quotations
          and letterhead.
        </p>
      </footer>
    </main>
  );
}
