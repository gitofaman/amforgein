# amforge.in

One-page site for Amforge India (steel forgings, Mumbai). Next.js 16 (App Router), TypeScript and plain CSS: the same setup as aman-portfolio. Built as plain static files (`output: "export"` in `next.config.ts`, into `out/`) and hosted on Cloudflare Pages' free plan, which allows business sites, so there is no monthly hosting cost. (Vercel's free plan is for personal, non-commercial use only.)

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

`app/components/RfqForm.tsx` posts each request straight from the browser to a Google Apps Script web app (`google-apps-script/Code.gs`). The script gives it an RFQ number (RFQ-YYMM-1001, 1002, ...), saves the attachments (up to 2 files, 10 MB each: PDF, image, CAD or ZIP) to Drive, adds a row to the Sheet, emails sales@ an alert with the files attached, and emails the buyer a copy. It goes direct to Google, so the site needs no server code and drawings up to 10 MB are fine.

- Setup: `google-apps-script/SETUP.md`. Then set `NEXT_PUBLIC_RFQ_ENDPOINT` (see `.env.example`) in `.env.local` and in the Cloudflare Pages project (Settings → Variables), and rebuild. The value is baked in at build time.
- With no endpoint set, or if a send fails, the buyer's email app opens with every field filled in, so no enquiry is lost.
- Add `?demo` to the URL to show the "Request received + RFQ number" screen without sending anything.
- Spam: a hidden `website` field plus a 3-second minimum; the script quietly drops both.
- amforge.in mail runs on Google Workspace, so run the script in the sales@amforge.in account: emails then come from sales@.

## Animations

Sections fade and slide up as they scroll into view, like Shopify's Dawn theme. Mark a server-rendered element with `{...reveal(order)}` from `app/reveal.ts`. The tiny script in `layout.tsx` does the work before React loads. With reduced motion turned on, or with no JS, everything just shows.

## Launch

- Cloudflare Pages: connect the GitHub repo. Build command `npm run build`, output folder `out`. Add `NEXT_PUBLIC_RFQ_ENDPOINT` under Variables.
- The domain is registered at Hostinger (its nameservers are Hostinger's). Cloudflare Pages needs the domain on Cloudflare's nameservers to serve amforge.in without www: add amforge.in to Cloudflare (free), check every DNS record came across, especially the Google MX records, then change the nameservers at Hostinger. The domain stays registered at Hostinger.
- `public/_headers` tells Cloudflare the preview image and apple icon are PNGs. After the first deploy, check: `curl -sI https://amforge.in/opengraph-image | grep -i content-type`.
- After launch: Search Console + sitemap (`/sitemap.xml`).
