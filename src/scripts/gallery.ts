// Swiping is plain CSS scrolling; this adds the arrow buttons and the "1 / 4" counter.
const track = document.querySelector<HTMLElement>('#gallery .track');
const counter = document.querySelector<HTMLElement>('#gallery .counter');

if (track && counter) {
  const slides = [...track.children] as HTMLElement[];
  const buttons = document.querySelectorAll<HTMLButtonElement>('#gallery [data-step]');
  const offset = (i: number) => slides[i].offsetLeft - slides[0].offsetLeft;

  const current = () =>
    slides.reduce((best, _, i) =>
      Math.abs(offset(i) - track.scrollLeft) < Math.abs(offset(best) - track.scrollLeft) ? i : best, 0);

  const update = () => {
    const i = current();
    counter.textContent = `${i + 1} / ${slides.length}`;
    buttons.forEach((b) => { b.disabled = !slides[i + Number(b.dataset.step)]; });
  };

  buttons.forEach((b) => b.addEventListener('click', () => {
    const next = current() + Number(b.dataset.step);
    if (slides[next]) track.scrollTo({ left: offset(next) });
  }));
  track.addEventListener('scroll', update, { passive: true });
  update();
}
