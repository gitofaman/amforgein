"use client";

import { useEffect, useState } from "react";
import { SITE } from "../content";
import { WhatsAppIcon } from "./Icons";

/** Phones only: quote + WhatsApp pinned to the bottom, hidden while the form itself is on screen. */
export function MobileBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("rfq");
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0.15 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`mobile-bar ${hidden ? "is-hidden" : ""}`} aria-hidden={hidden}>
      <a className="btn btn--lime" href="#quote" tabIndex={hidden ? -1 : 0}>
        Request a quote
      </a>
      <a className="btn btn--wa" href={SITE.whatsappHref} target="_blank" rel="noopener" tabIndex={hidden ? -1 : 0}>
        <WhatsAppIcon className="btn__icon" />
        WhatsApp
      </a>
    </div>
  );
}
