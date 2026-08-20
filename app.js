/* ═══════════════════════════════════════════
   راه‌اندازی اپلیکیشن
   ═══════════════════════════════════════════ */
(function () {
  const menuBtn = document.getElementById('menuBtn');
  const mainNav = document.getElementById('mainNav');

  function closeMenu() {
    mainNav.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  /* منوی موبایل */
  menuBtn.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* رویدادهای سراسری هدر */
  document.addEventListener('click', e => {
    if (e.target.closest('.main-nav a')) closeMenu();

    // سوییچ زبان
    if (e.target.closest('#langToggle')) { Toolix.i18n.toggle(); return; }

    // لینک‌های اسکرول به سکشن
    const sc = e.target.closest('a[data-scroll]');
    if (sc) {
      e.preventDefault();
      Toolix.ui.goHomeThenScroll(sc.dataset.scroll);
      return;
    }

    // کلیک روی لوگو در صفحه‌ی اصلی → اسکرول به بالا
    if (e.target.closest('a.brand') && Toolix.router.currentView === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* روتینگ */
  window.addEventListener('hashchange', () => Toolix.router.render());

  /* فوتر */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* اجرا */
  Toolix.ui.init();
  Toolix.i18n.applyLang();

  /* ── PWA ─────────────────────────────────
     بعد از افزودن sw.js این بخش را فعال کنید:
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
  }
  ─────────────────────────────────────────── */
})();