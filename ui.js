/* ═══════════════════════════════════════════
   UI — قالب‌ها، رندر، گرید، جزئیات، افکت‌ها
   ═══════════════════════════════════════════ */
window.Toolix = window.Toolix || {};

Toolix.ui = (function () {
  /* ── آیکون‌ها (SVG استروک) ── */
  const ICONS = {
    spark:    '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>',
    bolt:     '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/>',
    search:   '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    arrow:    '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    check:    '<path d="m5 12 5 5 9-10"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    refresh:  '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
    braces:   '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
    qr:       '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M20 20h.01"/><path d="M14 20h.01"/><path d="M20 14h.01"/><path d="M17.5 20h.01"/>',
    image:    '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    droplet:  '<path d="M12 3.5s5.5 5.9 5.5 9.7a5.5 5.5 0 0 1-11 0C6.5 9.4 12 3.5 12 3.5z"/><path d="M18.5 4.5v3"/><path d="M17 6h3"/>',
    asterisk: '<path d="M12 4v16"/><path d="m5.2 8 13.6 8"/><path d="m18.8 8-13.6 8"/>',
    terminal: '<path d="m4 17 6-5-6-5"/><path d="M12 19h8"/>'
  };

  const state = { query: '', filter: 'all' };
  let allPlugins = [];
  let pendingScroll = null;
  let io = null;
  let toastTimer = null;

  /* ── هلپرها ── */
  const $ = s => document.querySelector(s);
  const t = k => Toolix.i18n.t(k);
  const pick = obj => obj[Toolix.i18n.lang] || obj.fa;
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtNum = n => Number(n).toLocaleString(Toolix.i18n.lang === 'fa' ? 'fa-IR' : 'en-US');

  function icon(name, cls) {
    return `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function pricing(p) {
    return p.pricing === 'free'
      ? { cls: 'free', label: t('badge.free'), action: t('card.use') }
      : { cls: 'paid', label: t('badge.paid'), action: t('card.download') };
  }

  /* ── قالب‌ها ── */
  function heroHTML() {
    const mins = Toolix.DATA.plugins.slice(0, 6).map((p, i) => `
      <div class="mini ${i === 2 ? 'hot' : ''}" style="--h:${p.hue};animation-delay:${i * .55}s">
        ${icon(p.icon)}<span>${pick(p.short)}</span>
      </div>`).join('');

    return `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy reveal">
          <span class="hero-badge glass">${icon('spark', 'ic-xs')}<span data-i18n="hero.badge"></span></span>
          <h1 class="hero-title">
            <span data-i18n="hero.title1"></span>
            <em data-i18n="hero.accent"></em>
            <span data-i18n="hero.title2"></span>
          </h1>
          <p class="hero-sub" data-i18n="hero.sub"></p>
          <div class="hero-cta">
            <a href="#/" data-scroll="tools" class="btn btn-primary">${icon('bolt', 'ic-s')}<span data-i18n="hero.cta"></span></a>
            <a href="#/" data-scroll="about" class="btn btn-ghost"><span data-i18n="hero.cta2"></span></a>
          </div>
          <div class="hero-stats">
            <div class="stat"><b data-i18n="hero.s1v"></b><span data-i18n="hero.s1l"></span></div>
            <div class="stat"><b data-i18n="hero.s2v"></b><span data-i18n="hero.s2l"></span></div>
            <div class="stat"><b data-i18n="hero.s3v"></b><span data-i18n="hero.s3l"></span></div>
          </div>
        </div>
        <div class="hero-visual reveal" style="--d:.15s" aria-hidden="true">
          <div class="win-glow"></div>
          <div class="win glass">
            <div class="win-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="win-title">Toolix.app</span></div>
            <div class="win-grid">${mins}</div>
          </div>
          <span class="float-tag tag-a glass">${icon('check', 'ic-xs')}<span data-i18n="hero.tag1"></span></span>
          <span class="float-tag tag-b glass">${icon('download', 'ic-xs')}<span data-i18n="hero.tag2"></span></span>
        </div>
      </div>
    </section>`;
  }

  function marqueeHTML() {
    const items = Toolix.DATA.plugins.map(p => `<span class="mq">${pick(p.name)}<i>✦</i></span>`).join('');
    return `
    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <div class="marquee-set">${items}</div>
        <div class="marquee-set">${items}</div>
      </div>
    </div>`;
  }

  function toolsHTML() {
    return `
    <section class="tools-section" id="tools">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <span class="kicker" data-i18n="tools.kicker"></span>
            <h2 data-i18n="tools.title"></h2>
            <p class="section-sub" data-i18n="tools.sub"></p>
          </div>
          <div class="tools-controls">
            <label class="search glass">${icon('search', 'ic-s')}
              <input id="searchInput" type="search" autocomplete="off">
            </label>
            <div class="chips" role="group" aria-label="filter">
              <button class="chip" data-filter="all"  data-i18n="tools.all"  aria-pressed="false"></button>
              <button class="chip" data-filter="free" data-i18n="tools.free" aria-pressed="false"></button>
              <button class="chip" data-filter="paid" data-i18n="tools.paid" aria-pressed="false"></button>
            </div>
            <p class="tools-count" id="toolsCount"></p>
          </div>
        </div>
        <div class="plugin-grid" id="pluginGrid"></div>
        <p class="empty-state hidden" id="emptyState" data-i18n="tools.empty"></p>
      </div>
    </section>`;
  }

  function aboutHTML() {
    return `
    <section class="about-section" id="about">
      <div class="container">
        <div class="about-band glass reveal">
          <div>
            <span class="kicker">Toolix</span>
            <h2 data-i18n="about.title"></h2>
            <p class="section-sub" data-i18n="about.sub"></p>
          </div>
          <div class="feat-list">
            <div class="feat"><span class="feat-ic">${icon('bolt')}</span>
              <div><b data-i18n="about.f1t"></b><p data-i18n="about.f1d"></p></div></div>
            <div class="feat"><span class="feat-ic">${icon('download')}</span>
              <div><b data-i18n="about.f2t"></b><p data-i18n="about.f2d"></p></div></div>
            <div class="feat"><span class="feat-ic">${icon('refresh')}</span>
              <div><b data-i18n="about.f3t"></b><p data-i18n="about.f3d"></p></div></div>
          </div>
        </div>
      </div>
    </section>`;
  }

  function cardHTML(p, i) {
    const pr = pricing(p);
    return `
    <article class="plugin-card glass reveal" data-slug="${p.slug}" tabindex="0"
      style="--h:${p.hue};--d:${(i % 9) * 70}ms" aria-label="${pick(p.name)}">
      <div class="card-top">
        <div class="icon-tile">${icon(p.icon)}</div>
        <span class="badge ${pr.cls}">${pr.label}</span>
      </div>
      <h3 class="card-title">${pick(p.name)}</h3>
      <p class="card-desc">${pick(p.tagline)}</p>
      <div class="card-foot">
        <span class="meta">v${p.version} · ${t('cat.' + p.category)}</span>
        <button class="btn btn-primary btn-sm" data-action="use">${pr.action}</button>
      </div>
    </article>`;
  }

  function notFoundHTML() {
    return `
    <section class="detail container notfound">
      <h1 data-i18n="detail.notFound"></h1>
      <p data-i18n="detail.notFoundSub"></p>
      <button class="btn btn-primary" data-nav-home>${icon('arrow', 'ic-s flip-rtl')}<span data-i18n="detail.back"></span></button>
    </section>`;
  }

  /* ── رندرها ── */
  async function renderHome() {
    allPlugins = await Toolix.api.listPlugins();
    $('#app').innerHTML = heroHTML() + marqueeHTML() + toolsHTML() + aboutHTML();

    const input = $('#searchInput');
    input.value = state.query;
    input.setAttribute('placeholder', t('tools.searchPh'));
    input.setAttribute('aria-label', t('tools.searchPh'));

    renderGrid();
    observeReveals($('#app'));
  }

  function renderGrid() {
    const grid = $('#pluginGrid');
    if (!grid) return;
    const q = state.query.trim().toLowerCase();

    const list = allPlugins.filter(p => {
      if (state.filter !== 'all' && p.pricing !== state.filter) return false;
      if (!q) return true;
      return [p.name.fa, p.name.en, p.tagline.fa, p.tagline.en]
        .some(s => s.toLowerCase().includes(q));
    });

    grid.innerHTML = list.map((p, i) => cardHTML(p, i)).join('');
    $('#emptyState').classList.toggle('hidden', list.length > 0);
    const cnt = $('#toolsCount');
    if (cnt) cnt.textContent = t('tools.count').replace('{n}', fmtNum(list.length));
    observeReveals(grid);
  }

  async function renderDetail(slug) {
    const p = await Toolix.api.getPlugin(slug);
    const app = $('#app');
    if (!p) { app.innerHTML = notFoundHTML(); observeReveals(app); return; }

    const pr = pricing(p);
    const related = await Toolix.api.relatedPlugins(slug, 3);
    const steps = pick(p.steps).map((s, i) =>
      `<li><span class="step-num">${fmtNum(i + 1)}</span><span>${s}</span></li>`).join('');

    app.innerHTML = `
    <section class="detail container">
      <button class="back-link" data-nav-home>${icon('arrow', 'ic-s flip-rtl')}<span data-i18n="detail.back"></span></button>
      <div class="detail-panel glass reveal">
        <header class="detail-head">
          <div class="icon-tile lg" style="--h:${p.hue}">${icon(p.icon, 'ic-xl')}</div>
          <div class="detail-id">
            <div class="detail-title-row">
              <h1>${pick(p.name)}</h1>
              <span class="badge ${pr.cls}">${pr.label}</span>
            </div>
            <p class="detail-tagline">${pick(p.tagline)}</p>
            <div class="detail-meta">
              <span class="m-chip">${t('detail.version')}: <b>v${p.version}</b></span>
              <span class="m-chip">${t('detail.downloads')}: <b>${fmtNum(p.downloads)}</b></span>
              <span class="m-chip">${t('detail.category')}: <b>${t('cat.' + p.category)}</b></span>
              <span class="m-chip">${t('detail.updated')}: <b>${pick(p.updated)}</b></span>
            </div>
          </div>
          <div class="detail-action">
            <button class="btn btn-primary btn-lg" data-action="use">${pr.action}</button>
            <p class="action-note">${pr.cls === 'free' ? t('detail.freeNote') : t('detail.paidNote')}</p>
          </div>
        </header>
        <div class="detail-body">
          <div class="detail-desc">
            <h2 data-i18n="detail.about"></h2>
            <p>${pick(p.description)}</p>
          </div>
          <div class="how-box">
            <h2 data-i18n="detail.how"></h2>
            <ol class="steps">${steps}</ol>
          </div>
        </div>
      </div>
      ${related.length ? `
      <section class="related reveal">
        <h3 data-i18n="detail.related"></h3>
        <div class="plugin-grid">${related.map((r, i) => cardHTML(r, i)).join('')}</div>
      </section>` : ''}
    </section>`;
    observeReveals(app);
  }

  /* ── Reveal on scroll ── */
  function ensureIO() {
    if (!io) {
      io = new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }), { threshold: .12 });
    }
    return io;
  }
  function observeReveals(root) {
    if (!root) return;
    const els = root.querySelectorAll('.reveal:not(.in)');
    if (reduced()) { els.forEach(el => el.classList.add('in')); return; }
    const o = ensureIO();
    els.forEach(el => o.observe(el));
  }

  /* ── Toast ── */
  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ── اسکرول به سکشن از صفحه‌ی اصلی ── */
  function scrollToId(id) {
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    });
  }
  function goHomeThenScroll(id) {
    if (Toolix.router.currentView !== 'home') {
      pendingScroll = id;
      location.hash = '#/';
    } else {
      scrollToId(id);
    }
  }
  function afterRender() {
    if (pendingScroll) {
      const id = pendingScroll; pendingScroll = null;
      scrollToId(id);
    }
  }

  /* ── رویدادهای سراسری (delegation) ── */
  function init() {
    document.addEventListener('click', e => {
      // دکمه‌ی اکشن کارت/جزئیات
      const action = e.target.closest('[data-action="use"]');
      if (action) { toast(t('toast.demo')); return; }

      // بازگشت به خانه
      if (e.target.closest('[data-nav-home]')) { location.hash = '#/'; return; }

      // چیپ‌های فیلتر
      const chip = e.target.closest('.chip[data-filter]');
      if (chip) {
        state.filter = chip.dataset.filter;
        document.querySelectorAll('.chip[data-filter]').forEach(c => {
          const on = c === chip;
          c.classList.toggle('active', on);
          c.setAttribute('aria-pressed', on);
        });
        renderGrid();
        return;
      }

      // کلیک روی کارت → صفحه‌ی جزئیات
      const card = e.target.closest('.plugin-card[data-slug]');
      if (card) location.hash = '#/plugin/' + card.dataset.slug;
    });

    // جست‌وجو
    document.addEventListener('input', e => {
      if (e.target.id === 'searchInput') {
        state.query = e.target.value;
        renderGrid();
      }
    });

    // کیبورد: Enter/Space روی کارت
    document.addEventListener('keydown', e => {
      const card = e.target.closest && e.target.closest('.plugin-card[data-slug]');
      if (card && e.target === card && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        location.hash = '#/plugin/' + card.dataset.slug;
      }
    });

    // هایلایت دنبال‌کننده‌ی موس روی کارت‌ها
    if (window.matchMedia('(pointer:fine)').matches && !reduced()) {
      document.addEventListener('pointermove', e => {
        const card = e.target.closest && e.target.closest('.plugin-card');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    }
  }

  return {
    init, renderHome, renderDetail, afterRender,
    goHomeThenScroll, toast
  };
})();