import type { CSSProperties } from "react";

/**
 * Scroll reveal, like Shopify's Dawn theme: each marked block fades and slides up 2rem as it comes into view,
 * in order (`order` × 75 ms). Spread onto server-rendered elements only: `<div {...reveal(1)}>`.
 * REVEAL_SCRIPT (in layout.tsx) does the work before React loads, so nothing waits on the JS bundle.
 * Without that script (no JS, reduced motion, old browser) everything simply shows.
 */
export function reveal(order = 0, kind: "up" | "fade" = "up") {
  return {
    "data-reveal": kind,
    // the script adds .is-in before React hydrates: don't warn about that class
    suppressHydrationWarning: true,
    style: { "--i": order } as CSSProperties,
  };
}

export const REVEAL_SCRIPT = `(function(){var d=document.documentElement;try{
if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
d.classList.add("rv");
var go=function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-in");io.unobserve(e.target);}});},{rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll("[data-reveal]").forEach(function(el){io.observe(el);});};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
}catch(e){d.classList.remove("rv");}})();`;
