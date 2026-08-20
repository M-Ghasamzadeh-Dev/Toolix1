/* ═══════════════════════════════════════════
   سیستم دوزبانه — فارسی (RTL) / انگلیسی (LTR)
   ═══════════════════════════════════════════ */
window.Toolix = window.Toolix || {};

Toolix.i18n = (function () {
  const KEY = 'toolix-lang';

  const dict = {
    fa: {
      'meta.title': 'Toolix — جعبه‌ابزار آنلاین',
      'nav.home': 'خانه', 'nav.tools': 'ابزارها', 'nav.about': 'درباره ما',

      'hero.badge': 'جعبه‌ابزار آنلاین، مستقیم در مرورگر',
      'hero.title1': 'هر ابزار خوبی،', 'hero.accent': 'یک کلیک', 'hero.title2': 'دورتر.',
      'hero.sub': 'Toolix مجموعه‌ای از پلاگین‌ها و ابزارهای سبکِ آنلاین است؛ بدون نصب، بدون ثبت‌نام — فقط باز کن و استفاده کن.',
      'hero.cta': 'مشاهده‌ی ابزارها', 'hero.cta2': 'درباره‌ی Toolix',
      'hero.s1v': '۶+', 'hero.s1l': 'ابزار فعال',
      'hero.s2v': '۰', 'hero.s2l': 'نیاز به نصب',
      'hero.s3v': '۱۰۰٪', 'hero.s3l': 'شروع رایگان',
      'hero.tag1': 'اجرا در مرورگر', 'hero.tag2': 'آماده‌ی PWA',

      'tools.kicker': 'کتابخانه', 'tools.title': 'پلاگین‌ها و ابزارها',
      'tools.sub': 'جست‌وجو کن، فیلتر کن و همان لحظه استفاده کن.',
      'tools.searchPh': 'جست‌وجوی ابزار…',
      'tools.all': 'همه', 'tools.free': 'رایگان', 'tools.paid': 'پولی',
      'tools.count': '{n} ابزار',
      'tools.empty': 'نتیجه‌ای پیدا نشد؛ عبارت یا فیلتر را عوض کن.',

      'card.use': 'استفاده', 'card.download': 'دانلود',
      'badge.free': 'رایگان', 'badge.paid': 'پولی',
      'cat.dev': 'توسعه', 'cat.design': 'طراحی', 'cat.media': 'رسانه', 'cat.security': 'امنیت',

      'detail.back': 'بازگشت به ابزارها',
      'detail.about': 'درباره‌ی این ابزار', 'detail.how': 'نحوه‌ی استفاده',
      'detail.related': 'ابزارهای مرتبط',
      'detail.version': 'نسخه', 'detail.downloads': 'دانلود',
      'detail.category': 'دسته‌بندی', 'detail.updated': 'به‌روزرسانی',
      'detail.freeNote': 'رایگان برای همه', 'detail.paidNote': 'به‌زودی همراه با لایسنس',
      'detail.notFound': 'این ابزار پیدا نشد!',
      'detail.notFoundSub': 'ممکن است آدرس اشتباه باشد یا ابزار حذف شده باشد.',

      'about.title': 'چرا Toolix؟', 'about.sub': 'ساده، سریع و همیشه در دسترس.',
      'about.f1t': 'سبک و سریع', 'about.f1d': 'بدون نصب و ثبت‌نام؛ همه‌چیز همان لحظه در مرورگر اجرا می‌شود.',
      'about.f2t': 'قابل نصب روی دستگاه', 'about.f2d': 'به‌زودی Toolix را مثل یک اپلیکیشن (PWA) نصب می‌کنی.',
      'about.f3t': 'همیشه به‌روز', 'about.f3d': 'ابزارهای جدید مرتباً به کتابخانه اضافه می‌شوند.',

      'footer.tagline': 'مجموعه‌ی ابزارها و پلاگین‌های آنلاین؛ سبک، سریع و در دسترس.',
      'footer.links': 'لینک‌های سریع', 'footer.dev': 'نقشه‌ی راه',
      'footer.r1': 'نسخه‌ی PWA و قابلیت نصب',
      'footer.r2': 'اتصال به Supabase',
      'footer.r3': 'کتابخانه‌ی باز API',
      'footer.rights': 'همه‌ی حقوق محفوظ است.',

      'toast.demo': 'نسخه‌ی نمایشی — این ابزار به‌زودی فعال می‌شود ✦'
    },

    en: {
      'meta.title': 'Toolix — Your Online Toolbox',
      'nav.home': 'Home', 'nav.tools': 'Tools', 'nav.about': 'About',

      'hero.badge': 'Your online toolbox, right in the browser',
      'hero.title1': 'Every good tool,', 'hero.accent': 'one click', 'hero.title2': 'away.',
      'hero.sub': 'Toolix is a collection of lightweight online plugins and tools — no installs, no sign-up. Just open and use.',
      'hero.cta': 'Browse tools', 'hero.cta2': 'About Toolix',
      'hero.s1v': '6+', 'hero.s1l': 'Active tools',
      'hero.s2v': '0', 'hero.s2l': 'Installs needed',
      'hero.s3v': '100%', 'hero.s3l': 'Free to start',
      'hero.tag1': 'Runs in browser', 'hero.tag2': 'PWA-ready',

      'tools.kicker': 'Library', 'tools.title': 'Plugins & Tools',
      'tools.sub': 'Search, filter and use them instantly.',
      'tools.searchPh': 'Search tools…',
      'tools.all': 'All', 'tools.free': 'Free', 'tools.paid': 'Paid',
      'tools.count': '{n} tools',
      'tools.empty': 'Nothing found — try another keyword or filter.',

      'card.use': 'Use', 'card.download': 'Download',
      'badge.free': 'Free', 'badge.paid': 'Paid',
      'cat.dev': 'Dev', 'cat.design': 'Design', 'cat.media': 'Media', 'cat.security': 'Security',

      'detail.back': 'Back to tools',
      'detail.about': 'About this tool', 'detail.how': 'How to use',
      'detail.related': 'Related tools',
      'detail.version': 'Version', 'detail.downloads': 'Downloads',
      'detail.category': 'Category', 'detail.updated': 'Updated',
      'detail.freeNote': 'Free for everyone', 'detail.paidNote': 'License coming soon',
      'detail.notFound': 'Tool not found!',
      'detail.notFoundSub': 'The link may be wrong, or the tool has been removed.',

      'about.title': 'Why Toolix?', 'about.sub': 'Simple, fast and always within reach.',
      'about.f1t': 'Light & fast', 'about.f1d': 'No installs, no sign-up — everything runs right in your browser.',
      'about.f2t': 'Installable', 'about.f2d': "Soon you'll be able to install Toolix like a native app (PWA).",
      'about.f3t': 'Always fresh', 'about.f3d': 'New tools are added to the library all the time.',

      'footer.tagline': 'A collection of online tools & plugins — light, fast and within reach.',
      'footer.links': 'Quick links', 'footer.dev': 'Roadmap',
      'footer.r1': 'Installable PWA',
      'footer.r2': 'Supabase integration',
      'footer.r3': 'Open API library',
      'footer.rights': 'All rights reserved.',

      'toast.demo': 'Demo build — this tool goes live soon ✦'
    }
  };

  let lang = (function () {
    try { const s = localStorage.getItem(KEY); if (s === 'fa' || s === 'en') return s; } catch (e) {}
    return 'fa'; // زبان پیش‌فرض
  })();

  function t(key) {
    return (dict[lang] && dict[lang][key]) || key;
  }

  /** ترجمه‌ی همه‌ی عناصر استاتیک [data-i18n] و [data-i18n-ph] */
  function translateDom() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
  }

  /** اعمال زبان: جهت، title، ترجمه‌ی DOM و رندر مجدد ویوی فعلی */
  function applyLang() {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title = t('meta.title');
    document.querySelectorAll('#langToggle .lang-opt').forEach(s => {
      s.classList.toggle('active', s.dataset.lang === lang);
    });
    if (window.Toolix.router) {
      Toolix.router.render(); // ویوی فعلی با زبان جدید رندر می‌شود
    } else {
      translateDom();
    }
  }

  function toggle() {
    lang = lang === 'fa' ? 'en' : 'fa';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    applyLang();
  }

  return {
    t, translateDom, applyLang, toggle,
    get lang() { return lang; }
  };
})();