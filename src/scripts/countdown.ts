document.querySelectorAll<HTMLElement>('[data-countdown]').forEach((el) => {
  const target = Date.parse(el.dataset.countdown!);
  const tick = () => {
    const s = Math.floor((target - Date.now()) / 1000);
    if (s <= 0) {
      el.textContent = 'Ngày vui đã đến!';
      clearInterval(timer);
      return;
    }
    el.textContent = `${Math.floor(s / 86400)} ngày ${Math.floor(s / 3600) % 24} giờ ${Math.floor(s / 60) % 60} phút ${s % 60} giây`;
  };
  const timer = setInterval(tick, 1000);
  tick();
});
