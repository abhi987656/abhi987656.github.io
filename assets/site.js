// The strip of app screens on the home page: Previous and Next buttons and the arrow keys.
{
  const strip = document.getElementById('strip');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  if (strip && prev && next) {
    const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
    const go = (dir) => strip.scrollBy({ left: dir * strip.clientWidth * 0.8, behavior: smooth() });
    const update = () => {
      prev.disabled = strip.scrollLeft < 4;
      next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
    };
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    strip.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        go(e.key === 'ArrowRight' ? 1 : -1);
      }
    });
    strip.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(strip);
    update();
  }
}
