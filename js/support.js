/**
 * Support Center: Live FAQ Search, Topic Filters & Mailto Draft Builder
 */
(function () {
  const searchInput = document.getElementById('faq-search');
  const filterButtons = document.querySelectorAll('.filter-pill');
  const items = Array.from(document.querySelectorAll('.faq-item'));
  const emptyState = document.getElementById('faq-empty');
  const form = document.getElementById('support-form');
  const email = window.KEEPREMIND_CONFIG?.supportEmail || 'keepremind.support@gmail.com';

  let activeCategory = 'all';

  const applyFilter = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    items.forEach((item) => {
      const category = item.dataset.category || 'general';
      const matchesCat = activeCategory === 'all' || category === activeCategory;
      const matchesQuery = !query || item.textContent.toLowerCase().includes(query);
      const show = matchesCat && matchesQuery;
      item.style.display = show ? '' : 'none';
      if (show) {
        visibleCount++;
        if (query) item.open = true;
      }
    });

    if (emptyState) {
      emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      applyFilter();
    });
  });

  // Quick-card filter jump
  document.querySelectorAll('[data-jump-filter]').forEach((card) => {
    card.addEventListener('click', () => {
      const target = card.getAttribute('data-jump-filter');
      const pill = Array.from(filterButtons).find((b) => b.dataset.filter === target);
      pill?.click();
    });
  });

  searchInput?.addEventListener('input', applyFilter);

  // Client-side Mailto Draft Builder (Zero Backend Needed)
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const topic = document.getElementById('topic')?.value || 'Support Request';
    const device = document.getElementById('device')?.value.trim() || 'Not specified';
    const message = document.getElementById('message')?.value.trim() || '';

    const subject = `[KeepRemind] ${topic}`;
    const body = [
      'Hi KeepRemind Support,',
      '',
      message,
      '',
      '---',
      `Topic: ${topic}`,
      `Device / OS: ${device}`,
      `App Version: ${window.KEEPREMIND_CONFIG?.version || '1.0.0'}`,
    ].join('\n');

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.showToast?.('Opening your email draft...');
  });
})();
