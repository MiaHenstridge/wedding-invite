// Sends the RSVP form to the Google Sheet script (backend/Code.gs).
import { guestName, isGroup } from './guest-name';

const dialog = document.querySelector<HTMLDialogElement>('#rsvp');
const form = document.querySelector<HTMLFormElement>('#rsvp form');
const done = document.querySelector<HTMLElement>('#rsvp .done');

if (dialog && form && done) {
  document.querySelector('[data-rsvp-open]')!.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('.close')!.addEventListener('click', () => dialog.close());
  // A press that starts on the dark area around the pop-up closes it (Esc and the back gesture also do).
  dialog.addEventListener('pointerdown', (event) => {
    const box = dialog.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (event.target === dialog && !inside) dialog.close();
  });

  const button = form.querySelector('button')!;
  const error = form.querySelector<HTMLElement>('.error')!;
  const people = form.querySelector<HTMLElement>('[data-people]')!;
  const sendText = button.textContent;

  // Personal links: the name is fixed, so a changed reply replaces the earlier one.
  if (guestName && !isGroup) {
    const name = form.querySelector<HTMLInputElement>('[name=name]')!;
    name.value = guestName;
    name.readOnly = true;
  }

  form.addEventListener('change', () => {
    people.hidden = new FormData(form).get('attending') === 'no';
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(form));
    button.disabled = true;
    button.textContent = button.dataset.sending!;
    error.textContent = '';
    try {
      if (!form.dataset.endpoint) throw new Error('rsvp.endpoint is not set in wedding.ts');
      // A plain string body avoids a CORS preflight, which Apps Script cannot answer.
      const response = await fetch(form.dataset.endpoint, {
        method: 'POST',
        body: JSON.stringify({ ...fields, people: Number(fields.people), link: guestName, group: isGroup, lang: form.dataset.lang }),
        signal: AbortSignal.timeout(30000),
      });
      if (!(await response.json()).ok) throw new Error('The script refused the reply');
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch (e) {
      console.error(e);
      error.textContent = error.dataset.error!;
    } finally {
      button.disabled = false;
      button.textContent = sendText;
    }
  });

  done.querySelector('button')!.addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
  });
}
