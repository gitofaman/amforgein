// Every fact on the site lives here. Copy comes from the current amforge.in page.
// Anything still to be confirmed by Amforge is marked TBC (shown as a dashed "to confirm" box).

export const TBC = "__TBC__";

export const SITE = {
  url: "https://amforge.in",
  name: "Amforge India",
  email: "sales@amforge.in",
  phoneDisplay: "+91 98200 39662",
  phoneHref: "tel:+919820039662",
  // TODO confirm this number is on WhatsApp
  whatsappHref:
    "https://wa.me/919820039662?text=" +
    encodeURIComponent("Hello Amforge India, I would like a quote for a forged part."),
  city: "Mumbai, India",
  works: "Wada, Maharashtra",
  title: "Amforge India | Steel Forgings & CNC-Machined Parts, Made to Your Drawing",
  description:
    "Steel forgings and CNC-machined components made to customer drawings: wellhead parts, valve bodies, flanges and custom forgings. 4,000-ton press. Send your RFQ online.",
};

// Which logo the site uses until Mandeep sir picks one: "a" (parting-line A) or "b" (ring + centre mark).
export const LOGO_VARIANT: "a" | "b" = "a";

export const STATS: { value: string; unit: string; label: string; short?: string }[] = [
  { value: "4,000", unit: "t", label: "Hydraulic press" },
  { value: "45", unit: "t", label: "Counter-blow hammer" },
  { value: "3", unit: "", label: "Supply conditions: as-forged, rough-machined, finish-machined", short: "Supply conditions" },
];

export type DrawingKey = "casing" | "valve" | "flange" | "ring";

export const PRODUCTS: {
  fig: string;
  drawing: DrawingKey;
  drawingName: string;
  title: string;
  body: string;
}[] = [
  {
    fig: "01",
    drawing: "casing",
    drawingName: "Casing head",
    title: "Wellhead components",
    body: "Casing heads, tubing heads, hanger blanks, spacer spools and adapters.",
  },
  {
    fig: "02",
    drawing: "valve",
    drawingName: "Valve body",
    title: "Valve forgings",
    body: "Forged valve bodies and bonnets made to customer drawings.",
  },
  {
    fig: "03",
    drawing: "flange",
    drawingName: "Weld-neck flange",
    title: "Flanges, stub ends & fittings",
    body: "Flanges, nozzle blanks, stub ends and fittings in stainless steel and selected superalloys, subject to grade and specification review.",
  },
  {
    fig: "04",
    drawing: "ring",
    drawingName: "Forged ring",
    title: "Custom steel forgings",
    body: "Rings, blanks and special shapes, with machining allowances and supply condition agreed at quotation.",
  },
];

export const SPECS: { label: string; value: string }[] = [
  { label: "Forging", value: "4,000-ton hydraulic press and 45-ton counter-blow hammer, Wada forge shop" },
  { label: "Machining", value: "CNC machining to your drawing" },
  { label: "Supply condition", value: "As-forged · Rough-machined · Finish-machined" },
  { label: "Materials", value: "Stainless steel and selected superalloys, subject to grade and specification review" },
  { label: "Weight range", value: TBC },
  { label: "Inspection", value: "Material traceability, heat treatment, dimensional inspection, non-destructive examination" },
  { label: "Documentation", value: "Reviewed against your purchase specification" },
  { label: "API 6A", value: "Identify any API 6A requirements in your enquiry" },
];

export const STEPS = [
  {
    n: "01",
    title: "Send your drawing",
    body: "With material grade, quantity or annual volume, supply condition and any inspection requirements.",
  },
  {
    n: "02",
    title: "Get a quote",
    body: "We review the forging route, machining allowances and documentation, then send you a price.",
  },
  {
    n: "03",
    title: "Production & inspection",
    body: "Forged, machined, inspected and documented against your purchase specification.",
  },
];

// Empty until Amforge sends the list; the section then shows "to confirm" boxes.
export const CERTIFICATIONS: string[] = [];

export const SUPPLY_OPTIONS = ["As-forged", "Rough-machined", "Finish-machined", "Not sure yet"];

/** Header nav (desktop) and the hamburger menu (phones / tablets). */
export const NAV = [
  { href: "#products", label: "Products" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#quality", label: "Quality" },
  { href: "#rfq", label: "Contact" },
];
