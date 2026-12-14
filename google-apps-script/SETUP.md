# Quote form backend: setup (about 5 minutes)

The website's quote form sends each request to a Google Apps Script that lives inside a Google Sheet.
Do this in the Google account that should **send** the emails: sales@amforge.in for the real site.
To test before you have that, use your own account and redo these steps in sales@ later.

1. Create a new Google Sheet, e.g. "Amforge RFQs".
2. Open **Extensions → Apps Script**. Delete what's there and paste the whole of `Code.gs`. Save.
3. In the function dropdown at the top, pick **setup**, then press **Run**. Allow the permissions
   (Google shows "unverified app" because it's your own script: Advanced → Go to … → Allow).
   This adds the "Requests" tab and makes the Drive folder "Amforge RFQ attachments".
4. Optional: pick **testRequest** and Run. A test row appears and both test emails reach you. Delete the row after.
5. **Deploy → New deployment** → type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Press Deploy and copy the **Web app URL** (ends in `/exec`).
6. Give that URL to the website:
   - on this Mac: put `NEXT_PUBLIC_RFQ_ENDPOINT=<url>` in `.env.local`, then rebuild
   - on Cloudflare Pages: Project → Settings → Variables and Secrets → `NEXT_PUBLIC_RFQ_ENDPOINT` = `<url>`, then redeploy
     (the value is baked in at build time, so a redeploy is needed)

## Notes

- Alerts go to the account that owns the script. To send them somewhere else, set `ALERT_TO` at the top of `Code.gs`.
- Buyers' replies to their copy go to `REPLY_TO` (sales@amforge.in).
- After editing `Code.gs`: **Deploy → Manage deployments → ✎ → Version: New version → Deploy**. The URL stays the same.
- RFQ numbers count up from 1001 (`FIRST_NUMBER`). The counter lives in Project Settings → Script properties (`lastNumber`).
- Spam: the form has a hidden field bots fill in, and anything sent within 3 seconds of opening the page is dropped.
- Email limits: 100 recipients a day on a free Gmail, 1,500 on Google Workspace.
