# amforge.in

One-page site for Amforge India (steel forgings, Mumbai). Next.js 16 (App Router), TypeScript and plain CSS: the same setup as aman-portfolio. Hosted on Vercel, so there is no monthly hosting cost.

## Run

```sh
export PATH="/opt/homebrew/opt/node@24/bin:$PATH"   # Homebrew Node 26 is broken on this Mac (missing simdjson)
npm run dev        # http://localhost:3000
npm run build && npx next start -p 4310
```

## Where things are

- `app/content.ts`: every fact, number and line of copy. `TBC` marks anything still waiting on Amforge (weight range, certifications); those show as dashed "to confirm" boxes.
- `LOGO_VARIANT` in `app/content.ts`: `"a"` or `"b"`. Changing it switches the logo in the header, footer, favicon (`app/icon.svg`, which has to be changed by hand), apple icon and OG image.
- `app/logo-options`: the page that shows Mandeep sir the 2 logo options (not indexed). **Delete it before launch.**
- `logo/`: the logo marks as SVG, plus `ai-prompt.md` for trying other ideas in AI generators.
- `app/components/Drawings.tsx`: the 4 product line drawings (generic half sections).
- `app/opengraph-image.tsx`: the WhatsApp / LinkedIn preview image. It uses the fonts in `assets/og-fonts`.

## Quote form

`app/components/RfqForm.tsx` posts each request straight from the browser to a Google Apps Script web app (`google-apps-script/Code.gs`). The script gives it an RFQ number (RFQ-YYMM-1001, 1002, ...), saves the drawing to Drive, adds a row to the Sheet, emails sales@ an alert with the drawing attached, and emails the buyer a copy. It goes direct to Google rather than through a Vercel function because Vercel functions only accept 4.5 MB, and drawings can be 10 MB.

- Setup: `google-apps-script/SETUP.md`. Then set `NEXT_PUBLIC_RFQ_ENDPOINT` (see `.env.example`) in `.env.local` and in Vercel, and rebuild. The value is baked in at build time.
- With no endpoint set, or if a send fails, the buyer's email app opens with every field filled in, so no enquiry is lost.
- Add `?demo` to the URL to show the "Request received + RFQ number" screen without sending anything.
- Spam: a hidden `website` field plus a 3-second minimum; the script quietly drops both.
- amforge.in mail runs on Google Workspace, so run the script in the sales@amforge.in account: emails then come from sales@.

## Animations

Sections fade and slide up as they scroll into view, like Shopify's Dawn theme. Mark a server-rendered element with `{...reveal(order)}` from `app/reveal.ts`. The tiny script in `layout.tsx` does the work before React loads. With reduced motion turned on, or with no JS, everything just shows.

## Launch

- The domain is at Hostinger (its nameservers are Hostinger's). Add amforge.in to the Vercel project, point the A/CNAME records at Vercel, and leave the Google MX records alone.
- After launch: Search Console + sitemap (`/sitemap.xml`).
