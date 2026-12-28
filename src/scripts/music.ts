// Background music. Browsers block sound until the visitor taps the page, so this
// tries to play at once and otherwise starts on the first tap. Scrolling does not count as a tap.
const audio = document.querySelector<HTMLAudioElement>('#music');
const button = document.querySelector<HTMLButtonElement>('#music-toggle');

if (audio && button) {
  const gestures = ['pointerup', 'touchend', 'click', 'keydown'];
  const play = () => audio.play().catch(() => {}); // still blocked: the next tap tries again
  const firstTap = (event: Event) => {
    if (!button.contains(event.target as Node)) play(); // the button has its own handler
  };
  const stopWaiting = () => gestures.forEach((g) => document.removeEventListener(g, firstTap));

  const update = () => {
    button.classList.toggle('playing', !audio.paused);
    button.setAttribute('aria-label', audio.paused ? button.dataset.on! : button.dataset.off!);
  };
  audio.addEventListener('play', update);
  audio.addEventListener('pause', update);
  audio.addEventListener('playing', stopWaiting, { once: true });

  button.addEventListener('click', () => {
    stopWaiting(); // from here on, only the button decides
    if (audio.paused) play();
    else audio.pause();
  });

  // Silent while the guest is in another tab or app; continues when they come back.
  let resume = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resume = !audio.paused;
      audio.pause();
    } else if (resume) play();
  });

  gestures.forEach((g) => document.addEventListener(g, firstTap));
  play();
}
