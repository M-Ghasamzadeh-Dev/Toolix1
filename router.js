/* ═══════════════════════════════════════════
   روتر hash-based — بدون نیاز به سرور
   مسیرها:  #/            → صفحه‌ی اصلی
            #/plugin/slug → صفحه‌ی جزئیات
   ═══════════════════════════════════════════ */
window.Toolix = window.Toolix || {};

Toolix.router = (function () {
  let currentView = null;
  let lastKey = '';

  function parse() {
    const h = location.hash || '#/';
    const m = h.match(/^#\/plugin\/([\w-]+)/);
    if (m) return { view: 'plugin', slug: m[1] };
    return { view: 'home' };
  }

  async function render() {
    const r = parse();
    const key = r.view + ':' + (r.slug || '');

    if (r.view === 'plugin') {
      await Toolix.ui.renderDetail(r.slug);
    } else {
      await Toolix.ui.renderHome();
    }

    // فقط وقتی مسیر عوض شد، به بالای صفحه برو
    if (key !== lastKey) window.scrollTo({ top: 0, behavior: 'auto' });
    lastKey = key;
    currentView = r.view;

    Toolix.i18n.translateDom();
    Toolix.ui.afterRender();
  }

  return {
    render, parse,
    get currentView() { return currentView; }
  };
})();