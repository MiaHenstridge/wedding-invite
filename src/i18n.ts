// Turns the bilingual content in data/wedding.ts into one language.
// The language comes from the address: / is Vietnamese, /en/ is English.
import { wedding, labels } from './data/wedding';

export type Lang = 'vi' | 'en';

type Localized<T> =
  T extends { vi: infer V; en: infer E } ? V | E
  : T extends (infer U)[] ? Localized<U>[]
  : T extends object ? { [K in keyof T]: Localized<T[K]> }
  : T;

// Replaces every { vi, en } pair with the text for one language.
function localize<T>(value: T, lang: Lang): Localized<T>;
function localize(value: any, lang: Lang): any {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang));
  if (value && typeof value === 'object') {
    if ('vi' in value && 'en' in value) return value[lang];
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang)]));
  }
  return value;
}

// In a component: const { wedding, t, lang, mainEvent } = getContent(Astro.currentLocale);
export function getContent(locale: string | undefined) {
  const lang: Lang = locale === 'en' ? 'en' : 'vi';
  const content = localize(wedding, lang);
  return {
    lang,
    wedding: content,
    t: localize(labels, lang),
    // Falls back to the first event if the index points at one that was removed.
    mainEvent: content.events[content.mainEventIndex] ?? content.events[0],
  };
}

// Date and time of an event in Vietnam, whatever the time zone of the computer building the site.
export function dateParts(iso: string, lang: Lang) {
  const part = (options: Intl.DateTimeFormatOptions, locale = 'en-GB') =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(iso));
  const [day, month, year] = part({ day: '2-digit', month: '2-digit', year: 'numeric' }).split('/');
  const [hour, minute] = part({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).split(':');
  const weekday = part({ weekday: 'long' }, lang === 'en' ? 'en-GB' : 'vi-VN');
  const monthName = lang === 'en' ? part({ month: 'long' }) : `Tháng ${Number(month)}`;
  const h = Number(hour);
  return {
    day, month, year, weekday, monthName,
    time: lang === 'en'
      ? `${h % 12 || 12}${minute === '00' ? '' : `:${minute}`} ${h < 12 ? 'AM' : 'PM'}`
      : `${h} giờ${minute === '00' ? '' : ` ${minute}`}`,
    // English spells the month out: some guests read 12/03 as December 3.
    short: lang === 'en' ? `${Number(day)} ${monthName} ${year}` : `${day}.${month}.${year}`,
    full: lang === 'en' ? `${weekday}, ${Number(day)} ${monthName} ${year}` : `${weekday}, ${day}/${month}/${year}`,
  };
}
