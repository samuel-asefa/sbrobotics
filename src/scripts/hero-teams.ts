// Homepage hero: cycles through one photo per team.
// The active button's progress bar is a CSS animation, and its end moves the
// hero to the next team, so pausing the animation pauses the slideshow.
// With reduced motion nothing advances by itself; the buttons still work.

const hero = document.querySelector<HTMLElement>('[data-hero]');

if (hero) {
  const slides = [...hero.querySelectorAll<HTMLElement>('[data-hero-slide]')];
  const tabs = [...hero.querySelectorAll<HTMLButtonElement>('[data-hero-tab]')];
  const captions = [...hero.querySelectorAll<HTMLElement>('[data-hero-caption]')];
  const letter = hero.querySelector<HTMLElement>('[data-hero-letter]');
  const toggle = hero.querySelector<HTMLButtonElement>('[data-hero-toggle]');
  let current = 0;
  let request = 0;

  const show = async (index: number) => {
    const next = (index + slides.length) % slides.length;
    const id = ++request;
    const img = slides[next].querySelector('img');
    slides[next].hidden = false;
    // Wait for the photo so the hero never fades to an empty frame.
    await Promise.race([img?.decode().catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
    if (id !== request) return;
    current = next;
    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === next);
      s.setAttribute('aria-hidden', String(i !== next));
    });
    captions.forEach((c, i) => c.classList.toggle('is-active', i === next));
    captions.forEach((c, i) => c.setAttribute('aria-hidden', String(i !== next)));
    tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(i === next)));
    if (letter) letter.textContent = tabs[next].dataset.heroTab ?? '';
  };

  const setPaused = (paused: boolean) => {
    hero.dataset.paused = String(paused);
    toggle?.setAttribute('aria-label', paused ? 'Play team slideshow' : 'Pause team slideshow');
  };

  tabs.forEach((tab, i) => {
    // Picking a team stops the slideshow so the photo stays put.
    tab.addEventListener('click', () => {
      setPaused(true);
      show(i);
    });
    tab.addEventListener('animationend', () => {
      if (i === current) show(current + 1);
    });
  });
  toggle?.addEventListener('click', () => setPaused(hero.dataset.paused !== 'true'));

  // Load the other teams' photos once the page itself is done.
  const loadRest = () => slides.forEach((s) => (s.hidden = false));
  if (document.readyState === 'complete') loadRest();
  else window.addEventListener('load', loadRest, { once: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => (hero.dataset.offscreen = String(!e.isIntersecting))).observe(hero);
  }
}

export {};
