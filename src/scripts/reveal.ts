// Elements fade in the first time they are scrolled into view.
// Speed and distance are in styles/theme.css (--reveal-…); the effect itself is in styles/global.css.

// Add class="from-left" or class="from-right" to any element to make it slide in from that side.
const sideways = '.from-left, .from-right';
// What moves: every direct child of a section, plus the pieces inside these groups, one after another.
const selector = `main > section:not(#cover) > *, #events article > *, #invitation .guest > *, #events .when > *, ${sideways}`;
const skip = 'dialog, template, script, article, .guest, ol'; // groups whose pieces move instead, and things that are not shown

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
      (target as HTMLElement).style.transitionDelay = `${Math.min(i, 9) * 120}ms`;
      target.classList.add('shown');
      observer.unobserve(target);
    });
  }, { rootMargin: '0px 0px -40px' });

  const elements: Element[] = [];
  document.querySelectorAll(selector).forEach((element) => {
    if (element.matches(skip) || element.querySelector(sideways)) return; // a group with sideways pieces does not move itself
    element.classList.add('reveal');
    elements.push(element);
  });

  // Nothing appears behind the closed envelope.
  const start = () => elements.forEach((element) => observer.observe(element));
  if (document.documentElement.classList.contains('sealed')) document.addEventListener('invite-opened', start, { once: true });
  else start();
}
