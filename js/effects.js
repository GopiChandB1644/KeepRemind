/**
 * Motion & Visual Polish:
 * - Scroll reveal via IntersectionObserver
 * - Cursor-tracking spotlight glow on bento cards
 * - Subtle 3D tilt on hero phone stage (desktop pointers only)
 * - Seamless marquee track duplication
 */
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // 2. Spotlight Cursor Glow on Bento Cards
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (finePointer) {
    document.querySelectorAll('[data-spotlight]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });

    // 3. Subtle Hero Phone Parallax Tilt
    const stage = document.getElementById('hero-stage');
    if (stage && !prefersReduced) {
      const hero = stage.closest('.hero');
      hero?.addEventListener('pointermove', (e) => {
        const rect = hero.getBoundingClientRect();
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
        stage.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      hero?.addEventListener('pointerleave', () => {
        stage.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }
  }

  // 4. Duplicate Marquee Content for Seamless Infinite Loop
  const track = document.getElementById('marquee-track');
  if (track && !track.dataset.cloned) {
    const clone = track.innerHTML;
    track.insertAdjacentHTML('beforeend', clone);
    track.dataset.cloned = 'true';
  }
})();
