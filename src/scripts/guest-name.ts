// Personal links: https://.../?to=Anh%20Minh shows "Anh Minh" on the invite.
const guestName = new URLSearchParams(location.search).get('to')?.trim().slice(0, 80);
if (guestName) {
  // textContent, not innerHTML: the name comes from the URL and is untrusted.
  document.querySelectorAll('[data-guest-name]').forEach((el) => { el.textContent = guestName; });
}
