/**
 * Home Page Interactive Module Switcher + 6-Language Preview Card
 */
(function () {
  const cfg = window.KEEPREMIND_CONFIG;
  if (!cfg) return;

  // -------- Interactive 4-Module Switcher --------
  const tabsWrap = document.getElementById('modules-tabs');
  const indicator = document.getElementById('module-indicator');
  const panel = document.getElementById('module-panel');
  const infoWrap = document.getElementById('module-info');
  const badgeEl = document.getElementById('module-badge');
  const titleEl = document.getElementById('module-title');
  const descEl = document.getElementById('module-desc');
  const featuresEl = document.getElementById('module-features');
  const noteEl = document.getElementById('module-note');
  const screenEl = document.getElementById('module-screen');

  if (tabsWrap && panel) {
    const tabs = Array.from(tabsWrap.querySelectorAll('.module-tab'));
    const rootStyle = document.documentElement.style;
    let switchTimer;

    const checkIcon =
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

    const moveIndicator = (activeTab) => {
      if (!indicator || !activeTab) return;
      indicator.style.width = `${activeTab.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeTab.offsetLeft - 6}px)`;
    };

    const renderModule = (key, animate = true) => {
      const data = cfg.modules[key];
      if (!data) return;

      tabs.forEach((t) => {
        const selected = t.dataset.module === key;
        t.setAttribute('aria-selected', String(selected));
        t.tabIndex = selected ? 0 : -1;
        if (selected) moveIndicator(t);
      });

      rootStyle.setProperty('--module-accent', data.accent);
      rootStyle.setProperty('--module-accent-soft', data.accentSoft);
      rootStyle.setProperty('--module-accent-glow', data.accentGlow);

      const applyContent = () => {
        if (badgeEl) badgeEl.textContent = data.badge;
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.description;
        if (noteEl) noteEl.textContent = data.note;
        if (featuresEl) {
          featuresEl.innerHTML = data.features
            .map((item) => `<li><span class="module-check">${checkIcon}</span><span>${item}</span></li>`)
            .join('');
        }
        if (screenEl) {
          screenEl.src = data.image;
          screenEl.alt = data.alt;
        }
        infoWrap?.classList.remove('is-switching');
        screenEl?.classList.remove('is-switching');
      };

      clearTimeout(switchTimer);
      if (animate) {
        infoWrap?.classList.add('is-switching');
        screenEl?.classList.add('is-switching');
        switchTimer = setTimeout(applyContent, 160);
      } else {
        applyContent();
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => renderModule(tab.dataset.module, true));
      tab.addEventListener('keydown', (e) => {
        let next = idx;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else return;
        e.preventDefault();
        tabs[next].focus();
        renderModule(tabs[next].dataset.module, true);
      });
    });

    // Initial render without fade delay
    renderModule('lifepocket', false);
    window.addEventListener('resize', () => {
      const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
      moveIndicator(current);
    });
  }

  // -------- Interactive 6-Language Preview Card --------
  const langPills = document.querySelectorAll('.lang-pill');
  const langLabel = document.getElementById('lang-label');
  const langText = document.getElementById('lang-text');

  langPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const entry = cfg.languages[pill.dataset.lang];
      if (!entry) return;
      langPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      if (langText) langText.style.opacity = '0';
      setTimeout(() => {
        if (langLabel) langLabel.textContent = entry.label;
        if (langText) {
          langText.textContent = entry.text;
          langText.style.opacity = '1';
        }
      }, 110);
    });
  });
})();
