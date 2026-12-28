// Fills the four [data-value] elements (days, hours, minutes, seconds) once a second.
document.querySelectorAll<HTMLElement>('[data-countdown]').forEach((el) => {
  const target = Date.parse(el.dataset.countdown!);
  const values = el.querySelectorAll('[data-value]');
  const tick = () => {
    const s = Math.floor((target - Date.now()) / 1000);
    if (s <= 0) {
      el.textContent = 'Ngày vui đã đến!';
      clearInterval(timer);
      return;
    }
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .forEach((n, i) => { values[i].textContent = String(n); });
  };
  const timer = setInterval(tick, 1000);
  tick();
});
