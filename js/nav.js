/**
 * Navigation, Mobile Drawer, Toast Helper & Copy-Email Utility
 */
(function () {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky Header Scroll State
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile Drawer Controls
  const setDrawer = (open) => {
    if (!drawer || !toggle) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle?.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    setDrawer(!isOpen);
  });

  drawer?.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setDrawer(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawer(false);
      closeStoreModal();
    }
  });

  // Global Toast Notification
  let toastTimer;
  window.showToast = (message) => {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  };

  // Copy Support Email Everywhere
  const email = window.KEEPREMIND_CONFIG?.supportEmail || 'keepremind.support@gmail.com';
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        window.showToast(`Copied: ${email}`);
      } catch {
        // Fallback for non-HTTPS local file previews
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        window.showToast(`Copied: ${email}`);
      }
    });
  });

  // Store Release Modal (Home Page)
  const storeModal = document.getElementById('store-modal');
  const storeTitle = document.getElementById('store-modal-title');
  const storeBadge = document.getElementById('store-modal-badge');
  const storeMail = document.getElementById('store-modal-mailto');

  function closeStoreModal() {
    if (!storeModal) return;
    storeModal.classList.remove('is-open');
    storeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-store-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!storeModal) return;
      const platform = btn.getAttribute('data-store-modal') || 'Store';
      if (storeBadge) storeBadge.textContent = platform;
      if (storeTitle) storeTitle.textContent = `Coming Soon to ${platform}`;
      if (storeMail) {
        const subject = encodeURIComponent(`KeepRemind ${platform} Launch Update`);
        storeMail.href = `mailto:${email}?subject=${subject}`;
      }
      storeModal.classList.add('is-open');
      storeModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  storeModal?.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeStoreModal);
  });
})();
