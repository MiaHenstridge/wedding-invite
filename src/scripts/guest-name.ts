// Personal links: https://.../?to=Anh%20Minh shows "Anh Minh" on the invite.
// Group links add &group=1, so the RSVP form asks each person for their own name.
const params = new URLSearchParams(location.search);
export const guestName = params.get('to')?.trim().slice(0, 80) ?? '';
export const isGroup = params.get('group') === '1';

if (guestName) {
  // textContent, not innerHTML: the name comes from the URL and is untrusted.
  document.querySelectorAll('[data-guest-name]').forEach((el) => { el.textContent = guestName; });
}
