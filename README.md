# Nimash & Sachithra Wedding Invitation

- `/` – the invitation
- `/{guestName}` – the invitation personalised for a guest
- `/admin` – creates personalised links and WhatsApp messages (not password protected)

Names, parents, venue and reply-by date are in `src/wedding.ts`. The programme is in `src/components/Timeline.tsx`.

## Run locally

```
npm install
npm run dev
```

## Connect RSVP and Wishes to Google Sheets

1. Open the spreadsheet, then **Extensions > Apps Script**.
2. Replace everything in `Code.gs` with `google-apps-script/code.gs` and save.
3. Select the `setup` function, click **Run** and allow access. The `RSVP` and `Wishes` tabs appear with headers.
4. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**.
5. Put the URL ending in `/exec` into `WEB_APP_URL` in `src/googleSheets.ts`, or set it as `VITE_GOOGLE_SCRIPT_URL` in the hosting environment, and redeploy the site.

Until step 5 is done, both forms tell guests that their answer could not be sent.

Wishes are saved to the sheet only and are never displayed on the invitation.

## Link preview

On Vercel the preview image uses the project's production domain. Set `VITE_SITE_URL` to override it.
