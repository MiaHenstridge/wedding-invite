// Sends a form to the Google Sheet script (backend/Code.gs). Throws if it was not saved.
export async function send(endpoint: string | undefined, data: object) {
  if (!endpoint) throw new Error('rsvp.endpoint is not set in wedding.ts');
  // A plain string body avoids a CORS preflight, which Apps Script cannot answer.
  const response = await fetch(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(30000),
  });
  if (!(await response.json()).ok) throw new Error('The script refused the reply');
}
