type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

// Paste the Web App URL (ending in /exec) of google-apps-script/code.gs here,
// or set VITE_GOOGLE_SCRIPT_URL in the hosting environment.
const WEB_APP_URL = '';

const GOOGLE_SCRIPT_URL: string =
  (import.meta as unknown as { env: Record<string, string | undefined> }).env.VITE_GOOGLE_SCRIPT_URL?.trim() || WEB_APP_URL;

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Google Apps Script URL is not configured (see README.md)');
  }

  // A form-encoded POST needs no CORS preflight, so the script's reply is readable
  // and a failed save is reported to the guest instead of being silently lost.
  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    body: new URLSearchParams({ sheet, payload: JSON.stringify(payload) }),
  });
  const result = await response.json();
  if (!result.ok) throw new Error(result.error || 'The sheet rejected the submission');
}
