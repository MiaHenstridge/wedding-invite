// Guestbook: sends a message, and shows the ones ticked in the Google Sheet.
import { guestName, isGroup } from './guest-name';
import { send } from './send';

const section = document.querySelector<HTMLElement>('#guestbook');

if (section) {
  const form = section.querySelector('form')!;
  const button = form.querySelector('button')!;
  const status = form.querySelector<HTMLElement>('.status')!;
  const list = section.querySelector('ul')!;
  const template = section.querySelector('template')!;
  const name = form.querySelector<HTMLInputElement>('[name=name]')!;
  const message = form.querySelector<HTMLTextAreaElement>('[name=message]')!;
  const { endpoint, lang } = form.dataset;
  const sendText = button.textContent;

  // Filled in on personal links, but editable: guests may want to sign as a couple.
  if (guestName && !isGroup) name.value = guestName;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(form));
    button.disabled = true;
    button.textContent = button.dataset.sending!;
    status.textContent = '';
    status.classList.remove('failed');
    try {
      await send(endpoint, { ...fields, kind: 'message', link: guestName, lang });
      message.value = '';
      status.textContent = status.dataset.done!;
    } catch (e) {
      console.error(e);
      status.classList.add('failed');
      status.textContent = status.dataset.error!;
    } finally {
      button.disabled = false;
      button.textContent = sendText;
    }
  });

  // "2026-11-26 15:50" (Vietnam time) becomes 26/11/2026, 15:50, or 26 November 2026, 15:50 in English.
  const showDate = (value = '') => {
    const [date, time] = value.split(' ');
    if (!/^\d{4}-\d\d-\d\d$/.test(date)) return '';
    const day = lang === 'en'
      ? new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
      : date.split('-').reverse().join('/');
    return time ? `${day}, ${time}` : day;
  };

  const showMessages = async () => {
    try {
      const response = await fetch(`${endpoint}?messages=1`, { signal: AbortSignal.timeout(30000) });
      const { messages = [] } = await response.json();
      for (const m of messages) {
        const item = template.content.cloneNode(true) as DocumentFragment;
        // textContent, not innerHTML: guests wrote this, so it is untrusted.
        item.querySelector('.message')!.textContent = m.message;
        item.querySelector('.from')!.textContent = m.name;
        item.querySelector('.date')!.textContent = showDate(m.date);
        list.append(item);
      }
      list.hidden = !messages.length;
    } catch (e) {
      console.error(e); // the form still works without the list
    }
  };

  // Loads the messages only when the guest scrolls near them.
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    showMessages();
  }, { rootMargin: '800px' });
  observer.observe(section);
}
