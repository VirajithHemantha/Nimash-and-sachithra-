type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

// Web App URL of google-apps-script/code.gs
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxmsJRbXW3mVxYb8r2on_7K9WsgRRQKhgJQptPlHIb8qTgAmOaCHV07m-7cSeWf_a83ng/exec';

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  // A form-encoded POST needs no CORS preflight, so the script's reply is readable
  // and a failed save is reported to the guest instead of being silently lost.
  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    body: new URLSearchParams({ sheet, payload: JSON.stringify(payload) }),
  });
  const result = await response.json();
  if (!result.ok) throw new Error(result.error || 'The sheet rejected the submission');
}
