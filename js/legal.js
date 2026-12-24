/**
 * Legal Pages (Privacy & Terms): Print Action & TOC Active Scroll-Spy
 */
(function () {
  const printBtn = document.getElementById('print-page');
  printBtn?.addEventListener('click', () => window.print());

  const tocLinks = Array.from(document.querySelectorAll('.legal-toc a[href^="#"]'));
  if (!tocLinks.length || !('IntersectionObserver' in window)) return;

  const sections = tocLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        tocLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
      });
    },
    { rootMargin: '-20% 0px -68% 0px', threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
})();
