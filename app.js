(function () {
  'use strict';

  const LANG_STORAGE_KEY = 'caseclose-lang';
  const THEME_STORAGE_KEY = 'caseclose-theme';
  const STAR_CACHE_KEY = 'caseclose-live-stars-v3';
  const NPM_CACHE_KEY = 'caseclose-live-npm-v1';
  const STAR_CACHE_TTL_MS = 10 * 60 * 1000;
  const NEWS_COLLAPSED_COUNT = 4;

  const LIVE_NPM_PACKAGES = [
    { name: 'dsh-whip-supervisor', since: '2026-12-16', minDownloads: 2100 },
  ];

  const LIVE_REPOS = [
    'caseclose/cma-harness',
    'caseclose/dsh-whip-supervisor',
    'caseclose/vice-life-hud',
    'caseclose/work-encourager-open',
    'Valen-Team/open-skydive',
    'anomalyco/opencode',
    'MLNLP-World/Top-AI-Conferences-Paper-with-Code',
  ];

  const SECTION_I18N_MAP = [
    { id: 'research', kicker: 'kickerResearch', title: 'titleResearch', sub: 'subResearch' },
    { id: 'experience', kicker: 'kickerExperience', title: 'titleExperience', sub: 'subExperience' },
    { id: 'opensource', kicker: 'kickerOss', title: 'titleOss', sub: 'subOss' },
    { id: 'projects', kicker: 'kickerProjects', title: 'titleProjects', sub: 'subProjects' },
    { id: 'activity', kicker: 'kickerActivity', title: 'titleActivity', sub: 'subActivity' },
  ];

  const MONTHS_EN = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const MONTHS_ZH = [
    '1月', '2月', '3月', '4月', '5月', '6月',
    '7月', '8月', '9月', '10月', '11月', '12月',
  ];

  const ICONS = {
    sun: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    star: '<svg class="icon" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5 14.95 8.5l6.62.96-4.79 4.67 1.13 6.59L12 17.6l-5.91 3.12 1.13-6.59-4.79-4.67 6.62-.96L12 2.5Z"/></svg>',
    github: '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.67.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>',
    x: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/></svg>',
    zhihu: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    mail: '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    copy: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    external: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    arrowRight: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    download: '<svg class="icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    npm: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16.5 9.4-9-5.19"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/></svg>',
    paper: '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    pr: '<svg class="icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" x2="6" y1="9" y2="21"/></svg>',
    chevronDown: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    chevronUp: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
    fileText: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>',
  };

  const state = {
    lang: 'zh',
    theme: 'light',
    newsExpanded: false,
    projectFilter: 'all',
    openPrDrawers: new Set(),
    liveStars: Object.create(null),
    liveNpm: Object.create(null),
    toastTimer: null,
    cvMenuOpen: false,
    cvMenuUsesHidden: false,
    tooltipUsesHidden: false,
    toastUsesHidden: false,
  };

  function getData() {
    return window.SITE_DATA || null;
  }

  function $(id) {
    return document.getElementById(id);
  }

  function esc(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (!url || typeof url !== 'string') return '#';
    const trimmed = url.trim();
    if (/^(javascript|vbscript|data):/i.test(trimmed)) return '#';
    return esc(trimmed);
  }

  function isExternalUrl(url) {
    return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
  }

  function isImagePath(val) {
    if (!val || typeof val !== 'string') return false;
    const s = val.trim();
    return (
      /^(\.?\.?\/|https?:\/\/|assets\/)/i.test(s) ||
      /\.(svg|png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(s)
    );
  }

  function stripMailto(val) {
    if (!val || typeof val !== 'string') return '';
    return val.trim().replace(/^mailto:/i, '').trim();
  }

  function hasArrowGlyph(text) {
    return /[↗→↑]/.test(String(text || ''));
  }

  function pick(val, lang) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string' || typeof val === 'number') return String(val);
    if (typeof val === 'object') {
      const target = lang || state.lang;
      if (val[target] !== undefined && val[target] !== null) return String(val[target]);
      if (val.en !== undefined && val.en !== null) return String(val.en);
      if (val.zh !== undefined && val.zh !== null) return String(val.zh);
    }
    return '';
  }

  function renderSegments(segments) {
    if (segments === null || segments === undefined) return '';
    if (typeof segments === 'string' || typeof segments === 'number') {
      return esc(segments);
    }
    let list = segments;
    if (!Array.isArray(list) && typeof list === 'object') {
      list = list[state.lang] || list.en || list.zh;
      if (typeof list === 'string' || typeof list === 'number') return esc(list);
    }
    if (!Array.isArray(list)) return '';

    return list
      .map((seg) => {
        if (seg === null || seg === undefined) return '';
        if (typeof seg === 'string' || typeof seg === 'number') return esc(seg);
        if (typeof seg !== 'object') return '';
        if (seg.a !== undefined && seg.a !== null) {
          const href = typeof seg.href === 'string' ? seg.href : '#';
          const ext = isExternalUrl(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
          const text = typeof seg.a === 'object' ? pick(seg.a, state.lang) : seg.a;
          return `<a href="${safeUrl(href)}"${ext}>${esc(text)}</a>`;
        }
        if (seg.b !== undefined && seg.b !== null) {
          const text = typeof seg.b === 'object' ? pick(seg.b, state.lang) : seg.b;
          return `<strong>${esc(text)}</strong>`;
        }
        if (seg.t !== undefined && seg.t !== null) {
          const text = typeof seg.t === 'object' ? pick(seg.t, state.lang) : seg.t;
          return esc(text);
        }
        return '';
      })
      .join('');
  }

  function t(key, fallback) {
    const data = getData();
    const dict = data && data.i18n;
    if (dict) {
      if (dict[state.lang] && dict[state.lang][key] !== undefined) {
        return String(dict[state.lang][key]);
      }
      if (dict.en && dict.en[key] !== undefined) {
        return String(dict.en[key]);
      }
      if (dict.zh && dict.zh[key] !== undefined) {
        return String(dict.zh[key]);
      }
    }
    return fallback !== undefined ? fallback : '';
  }

  function safeStorageGet(storage, key) {
    try {
      return storage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(storage, key, val) {
    try {
      storage.setItem(key, val);
    } catch (_) {
      // Ignore private browsing / quota errors
    }
  }

  function formatStars(count) {
    const num = Number(count);
    if (!Number.isFinite(num) || num < 0) return '';
    if (num >= 100000) return `${(num / 1000).toFixed(0)}k`;
    if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    return num.toLocaleString('en-US');
  }

  function formatStatNumber(val) {
    if (val === null || val === undefined) return '0';
    if (typeof val === 'number' && Number.isFinite(val)) {
      return val.toLocaleString('en-US');
    }
    return String(val);
  }

  function getLiveStarCount(repo) {
    if (!repo || typeof repo !== 'string') return null;
    const key = repo.trim().toLowerCase();
    const live = state.liveStars[key];
    return typeof live === 'number' && Number.isFinite(live) ? live : null;
  }

  function getStarText(repo, fallbackNum, fallbackDisplay) {
    const live = getLiveStarCount(repo);
    if (live !== null) return formatStars(live);
    if (fallbackDisplay) return String(fallbackDisplay);
    if (typeof fallbackNum === 'number' && Number.isFinite(fallbackNum)) {
      return formatStars(fallbackNum);
    }
    return '';
  }

  function getInitials(name) {
    const parts = String(name || '')
      .replace(/[-_]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return '??';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get('lang') || '').toLowerCase();
      if (qLang === 'en' || qLang === 'zh') return qLang;
    } catch (_) {
      // Ignore malformed URLSearchParams
    }
    const saved = safeStorageGet(window.localStorage, LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
    return 'zh';
  }

  function resolveInitialTheme() {
    const saved = safeStorageGet(window.localStorage, THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyTheme(theme, persist) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    if (persist) {
      safeStorageSet(window.localStorage, THEME_STORAGE_KEY, state.theme);
    }
    updateThemeButton();
  }

  function updateThemeButton() {
    const btn = $('themeToggle');
    if (!btn) return;
    const isDark = state.theme === 'dark';
    btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    const label = isDark
      ? state.lang === 'zh'
        ? '切换浅色主题 (T)'
        : 'Switch to light theme (T)'
      : state.lang === 'zh'
      ? '切换深色主题 (T)'
      : 'Switch to dark theme (T)';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    btn.setAttribute('aria-pressed', String(isDark));
  }

  function updateLangButton() {
    const btn = $('langToggle');
    if (!btn) return;
    btn.textContent = state.lang === 'zh' ? 'EN' : '中文';
    btn.setAttribute('data-lang', state.lang);
    const aria = state.lang === 'zh' ? 'Switch to English (L)' : '切换为中文 (L)';
    btn.setAttribute('aria-label', aria);
    btn.setAttribute('title', aria);
  }

  function syncUrlLangParam(lang) {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      }
    } catch (_) {
      // Ignore history errors on file:// URLs
    }
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    const title = t('pageTitle', null);
    if (title) document.title = title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const val = t(key, null);
      if (val !== null && val !== '') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (!key) return;
      const val = t(key, null);
      if (val) el.setAttribute('aria-label', val);
    });

    // Hydrate section kickers, headings, and descriptions across all 5 main sections below #news
    SECTION_I18N_MAP.forEach(({ id, kicker, title: titleKey, sub }) => {
      const section = $(id);
      if (!section) return;
      const head = section.querySelector('.section-head');
      if (!head) return;
      const kickerEl = head.querySelector('.section-kicker');
      const h2El = head.querySelector('h2');
      const pEl = head.querySelector('p');
      const kickerVal = t(kicker, null);
      const titleVal = t(titleKey, null);
      const subVal = t(sub, null);
      if (kickerEl && kickerVal) kickerEl.textContent = kickerVal;
      if (h2El && titleVal) h2El.textContent = titleVal;
      if (pEl && subVal) pEl.textContent = subVal;
    });

    // Hydrate heatmap Less / More legend labels
    const legend = document.querySelector('.heatmap-legend');
    if (legend) {
      const spans = Array.from(legend.children).filter(
        (el) => el.tagName === 'SPAN' && !el.classList.contains('hm-swatch')
      );
      if (spans.length >= 2) {
        const lessVal = t('less', null);
        const moreVal = t('more', null);
        if (lessVal) spans[0].textContent = lessVal;
        if (moreVal) spans[spans.length - 1].textContent = moreVal;
      }
    }

    updateLangButton();
    updateThemeButton();
  }

  function setCvMenuOpen(open) {
    const menu = $('cvMenu');
    const btn = $('cvMenuBtn');
    state.cvMenuOpen = Boolean(open);
    if (menu) {
      menu.classList.toggle('open', state.cvMenuOpen);
      if (state.cvMenuUsesHidden) {
        menu.hidden = !state.cvMenuOpen;
      }
      if (menu.parentElement && /cv|drop|menu/i.test(menu.parentElement.className || '')) {
        menu.parentElement.classList.toggle('open', state.cvMenuOpen);
      }
    }
    if (btn) {
      btn.setAttribute('aria-expanded', String(state.cvMenuOpen));
    }
  }

  function hydrateCvMenu() {
    const menu = $('cvMenu');
    const data = getData();
    if (!menu || !data || !data.profile || !data.profile.links) return;
    const links = data.profile.links;
    if (menu.children.length === 0) {
      const items = [];
      if (links.cvEn) {
        items.push(
          `<a role="menuitem" href="${safeUrl(links.cvEn)}" target="_blank" rel="noopener noreferrer" data-i18n="cvEn">${esc(t('cvEn', 'Resume (EN)'))}</a>`
        );
      }
      if (links.cvZh) {
        items.push(
          `<a role="menuitem" href="${safeUrl(links.cvZh)}" target="_blank" rel="noopener noreferrer" data-i18n="cvZh">${esc(t('cvZh', '简历 (中文)'))}</a>`
        );
      }
      menu.innerHTML = items.join('');
    } else {
      const enEl = menu.querySelector('[data-i18n="cvEn"]');
      const zhEl = menu.querySelector('[data-i18n="cvZh"]');
      if (enEl && links.cvEn) enEl.setAttribute('href', links.cvEn);
      if (zhEl && links.cvZh) zhEl.setAttribute('href', links.cvZh);
    }
  }

  function setMobileNavOpen(open) {
    const navLinks = $('navLinks');
    const navToggle = $('navToggle');
    const header = $('siteHeader');
    const isOpen = Boolean(open);
    if (navLinks) navLinks.classList.toggle('open', isOpen);
    if (header) header.classList.toggle('nav-open', isOpen);
    if (navToggle) {
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    }
  }

  /* ==================== Render: Hero & Portrait Dossier ==================== */

  function renderHero() {
    const data = getData();
    const profile = data && data.profile;
    if (!profile) return;

    const statusEl = $('heroStatus');
    if (statusEl) {
      const statusText = pick(profile.status, state.lang);
      const dot = statusEl.querySelector('.status-dot, .dot, .pulse-dot');
      if (dot) {
        let textSpan = statusEl.querySelector('.status-text');
        if (!textSpan) {
          statusEl.innerHTML = '';
          statusEl.appendChild(dot);
          textSpan = document.createElement('span');
          textSpan.className = 'status-text';
          statusEl.appendChild(textSpan);
        }
        textSpan.textContent = statusText;
      } else {
        statusEl.textContent = statusText;
      }
    }

    const locationEl = $('heroLocation');
    if (locationEl && profile.location) {
      locationEl.textContent = pick(profile.location, state.lang);
    }

    const nameEl = $('heroName');
    if (nameEl) nameEl.textContent = profile.nameEn || 'Feng WANG';

    const nameZhEl = $('heroNameZh');
    if (nameZhEl) nameZhEl.textContent = profile.nameZh || '王峰';

    const taglineEl = $('heroTagline');
    if (taglineEl) taglineEl.textContent = pick(profile.tagline, state.lang);

    const bioEl = $('heroBio');
    if (bioEl) {
      if (Array.isArray(profile.bioParagraphs) && profile.bioParagraphs.length > 0) {
        bioEl.innerHTML = profile.bioParagraphs
          .map((p) => {
            if (!p) return '';
            const segs =
              Array.isArray(p) || typeof p === 'string'
                ? p
                : p[state.lang] || p.en || p.zh;
            const html = renderSegments(segs);
            return html ? `<p>${html}</p>` : '';
          })
          .join('');
      } else if (profile.bio) {
        const text = esc(pick(profile.bio, state.lang)).replace(/\n/g, '<br>');
        bioEl.innerHTML = bioEl.tagName === 'P' ? text : `<p>${text}</p>`;
      }
    }

    const interestsEl = $('heroInterests');
    if (interestsEl && Array.isArray(profile.researchInterests)) {
      interestsEl.innerHTML = profile.researchInterests
        .map((item) => {
          const href = item && item.href ? item.href : '#research';
          const ext = isExternalUrl(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
          const label = typeof item === 'string' ? item : pick(item.label, state.lang);
          return `<a class="interest-chip" href="${safeUrl(href)}"${ext}>${esc(label)}</a>`;
        })
        .join('');
    }

    const links = profile.links || {};
    const pkuEmail = stripMailto(links.pkuMail);
    const gmailEmail = stripMailto(links.gmail);
    const cvUrl = state.lang === 'zh' ? links.cvZh || links.cvEn : links.cvEn || links.cvZh;

    const actionsEl = $('heroActions');
    if (actionsEl) {
      const items = [];
      if (links.github) {
        items.push(
          `<a class="btn btn-primary btn-sm" href="${safeUrl(links.github)}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>${esc(t('ctaGithub', 'GitHub'))}</span></a>`
        );
      }
      if (cvUrl) {
        const cvLabel =
          t('ctaCv', null) ||
          t('ctaResume', null) ||
          (state.lang === 'zh'
            ? t('cvZh', '简历 · 中文 (PDF)')
            : t('cvEn', 'Resume · EN (PDF)'));
        items.push(
          `<a class="btn btn-secondary btn-sm" href="${safeUrl(cvUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.fileText}<span>${esc(cvLabel)}</span></a>`
        );
      }
      if (pkuEmail) {
        items.push(
          `<button type="button" class="btn btn-secondary btn-sm" data-copy-email="${esc(pkuEmail)}">${ICONS.copy}<span>${esc(t('ctaCopyPku', 'PKU Mail'))}</span></button>`
        );
      }
      if (gmailEmail) {
        items.push(
          `<button type="button" class="btn btn-ghost btn-sm" data-copy-email="${esc(gmailEmail)}">${ICONS.mail}<span>${esc(t('ctaCopyGmail', 'Gmail'))}</span></button>`
        );
      }
      if (links.x) {
        items.push(
          `<a class="social-pill" href="${safeUrl(links.x)}" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter">${ICONS.x}<span>X</span></a>`
        );
      }
      if (links.zhihu) {
        items.push(
          `<a class="social-pill" href="${safeUrl(links.zhihu)}" target="_blank" rel="noopener noreferrer">${ICONS.zhihu}<span>${state.lang === 'zh' ? '知乎' : 'Zhihu'}</span></a>`
        );
      }
      actionsEl.innerHTML = items.join('');
    }

    const affilsEl = $('heroAffiliations');
    if (affilsEl && Array.isArray(profile.quickAffiliations)) {
      affilsEl.innerHTML = profile.quickAffiliations
        .map((a) => {
          const href = a.href || '#experience';
          const ext = isExternalUrl(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
          const name = pick(a.name, state.lang);
          const role = pick(a.role, state.lang);
          const period = pick(a.period, state.lang);
          const visual = isImagePath(a.logo)
            ? `<img class="affil-logo" src="${safeUrl(a.logo)}" alt="" width="28" height="28" loading="lazy" decoding="async">`
            : `<span class="affil-mono${a.tone === 'accent' ? ' accent' : ''}" aria-hidden="true">${esc(a.monogram || getInitials(name))}</span>`;

          return `
            <a class="affil-row" href="${safeUrl(href)}"${ext}>
              ${visual}
              <div class="affil-main">
                <div class="affil-name">${esc(name)}</div>
                <div class="affil-role">${esc(role)}</div>
              </div>
              ${period ? `<span class="affil-period">${esc(period)}</span>` : ''}
            </a>
          `;
        })
        .join('');
    }

    const metricsEl = $('heroMetrics');
    if (metricsEl && Array.isArray(data.metrics)) {
      metricsEl.innerHTML = data.metrics
        .map((m) => {
          const href = m.href || '#research';
          const ext = isExternalUrl(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
          const sub = pick(m.sub, state.lang);
          const npmInfo = m.npmPackage ? state.liveNpm[m.npmPackage] : null;
          const valText =
            npmInfo && npmInfo.downloadsLabel ? npmInfo.downloadsLabel : m.value;
          const npmAttr = m.npmPackage
            ? ` data-live-npm-downloads="${esc(m.npmPackage)}"`
            : '';
          return `
            <a class="metric-tile" href="${safeUrl(href)}"${ext}>
              <div class="metric-val"${npmAttr}>${esc(valText)}</div>
              <div class="metric-label">${esc(pick(m.label, state.lang))}</div>
              ${sub ? `<div class="metric-sub">${esc(sub)}</div>` : ''}
            </a>
          `;
        })
        .join('');
    }
  }

  /* ==================== Render: News & Milestones ==================== */

  function renderNews() {
    const data = getData();
    const listEl = $('newsList');
    const toggleBtn = $('newsToggleBtn');
    const newsItems = data && Array.isArray(data.news) ? data.news : [];
    if (!listEl) return;

    const total = newsItems.length;
    const visible = state.newsExpanded
      ? newsItems
      : newsItems.slice(0, NEWS_COLLAPSED_COUNT);

    listEl.innerHTML = visible
      .map((item) => {
        const toneClass =
          item.tone === 'accent' ? ' accent' : item.tone === 'gold' ? ' gold' : '';
        const rawSegments = item.segments || item.body;
        const segs = Array.isArray(rawSegments)
          ? rawSegments
          : rawSegments && typeof rawSegments === 'object'
          ? rawSegments[state.lang] || rawSegments.en || rawSegments.zh
          : pick(item.text, state.lang);

        return `
          <li class="news-item">
            <span class="news-date">${esc(pick(item.date, state.lang))}</span>
            <span class="news-tag${toneClass}">${esc(pick(item.tag, state.lang))}</span>
            <div class="news-text">${renderSegments(segs)}</div>
          </li>
        `;
      })
      .join('');

    if (toggleBtn) {
      if (total > NEWS_COLLAPSED_COUNT) {
        const rawLabel = state.newsExpanded
          ? t('newsShowLess', state.lang === 'zh' ? '收起部分动态' : 'Show fewer')
          : t('newsShowMore', state.lang === 'zh' ? '展开全部动态' : 'Show all updates');
        const label = rawLabel.replace(/\{(n|count)\}/g, String(total));
        const hasGlyph = /[▾▴▼▲↓↑]/.test(label);
        toggleBtn.hidden = false;
        toggleBtn.setAttribute('aria-expanded', String(state.newsExpanded));
        toggleBtn.innerHTML = hasGlyph
          ? esc(label)
          : `<span>${esc(label)}</span>${state.newsExpanded ? ICONS.chevronUp : ICONS.chevronDown}`;
      } else {
        toggleBtn.hidden = true;
      }
    }
  }

  function setupNewsToggle() {
    const toggleBtn = $('newsToggleBtn');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      state.newsExpanded = !state.newsExpanded;
      renderNews();
    });
  }

  /* ==================== Render: Research Themes ==================== */

  function renderResearchThemes() {
    const data = getData();
    const container = $('researchThemes');
    if (!container || !data || !Array.isArray(data.researchThemes)) return;

    container.innerHTML = data.researchThemes
      .map((th) => {
        const href = th.href || '#research';
        const ext = isExternalUrl(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
        const kicker = pick(th.kicker, state.lang);
        const tags = Array.isArray(th.tags)
          ? th.tags
          : Array.isArray(th.chips)
          ? th.chips
          : [];

        return `
          <a class="theme-card" href="${safeUrl(href)}"${ext}>
            ${kicker ? `<div class="theme-kicker">${esc(kicker)}</div>` : ''}
            <h3 class="theme-title">${esc(pick(th.title, state.lang))}</h3>
            <p class="theme-desc">${esc(pick(th.desc, state.lang))}</p>
            ${
              tags.length
                ? `<div class="theme-tags">${tags
                    .map((tg) => `<span class="tag">${esc(pick(tg, state.lang))}</span>`)
                    .join('')}</div>`
                : ''
            }
          </a>
        `;
      })
      .join('');
  }

  /* ==================== Render: Experience / Edu / Honors / Leadership ==================== */

  function renderAbout() {
    const data = getData();
    if (!data) return;

    const expEl = $('experienceTimeline');
    if (expEl && Array.isArray(data.experience)) {
      expEl.innerHTML = data.experience
        .map((exp) => {
          const period = pick(exp.period, state.lang);
          const loc = pick(exp.location, state.lang);
          const periodLine = [period, loc].filter(Boolean).join(' · ');
          const highlights = Array.isArray(exp.highlights) ? exp.highlights : [];

          return `
            <article class="exp-card">
              <div class="exp-head">
                <div>
                  <h3 class="exp-org">${esc(pick(exp.org, state.lang))}</h3>
                  <div class="exp-role">${esc(pick(exp.role, state.lang))}</div>
                </div>
                ${periodLine ? `<div class="exp-period">${esc(periodLine)}</div>` : ''}
              </div>
              ${
                highlights.length
                  ? `<div class="exp-highlights">${highlights
                      .map((h) => {
                        const badge = pick(h.badge, state.lang);
                        const metrics = Array.isArray(h.metrics) ? h.metrics : [];
                        return `
                          <div class="exp-sub">
                            <div class="exp-sub-head">
                              <h4 class="exp-sub-title">${esc(pick(h.title, state.lang))}</h4>
                              ${badge ? `<span class="badge badge-accent">${esc(badge)}</span>` : ''}
                            </div>
                            <p class="exp-sub-desc">${esc(pick(h.summary, state.lang))}</p>
                            ${
                              metrics.length
                                ? `<div class="exp-metrics">${metrics
                                    .map((m) => `<span class="tag">${esc(pick(m, state.lang))}</span>`)
                                    .join('')}</div>`
                                : ''
                            }
                          </div>
                        `;
                      })
                      .join('')}</div>`
                  : ''
              }
            </article>
          `;
        })
        .join('');
    }

    const eduEl = $('educationList');
    if (eduEl && Array.isArray(data.education)) {
      eduEl.innerHTML = data.education
        .map((ed) => {
          const school = pick(ed.school, state.lang);
          const meta = [pick(ed.dept, state.lang), pick(ed.period, state.lang)]
            .filter(Boolean)
            .join(' · ');
          const note = pick(ed.note, state.lang);
          return `
            <article class="edu-card">
              ${
                isImagePath(ed.logo)
                  ? `<img class="edu-logo" src="${safeUrl(ed.logo)}" alt="${esc(school)}" loading="lazy" decoding="async">`
                  : ''
              }
              <div class="edu-body">
                <h3 class="edu-school">${esc(school)}</h3>
                <div class="edu-degree">${esc(pick(ed.degree, state.lang))}</div>
                ${meta ? `<div class="edu-meta">${esc(meta)}</div>` : ''}
                ${note ? `<p class="edu-note">${esc(note)}</p>` : ''}
              </div>
            </article>
          `;
        })
        .join('');
    }

    const honorsEl = $('honorsList');
    if (honorsEl && Array.isArray(data.honors)) {
      honorsEl.innerHTML = data.honors
        .map((h) => {
          const detail = pick(h.detail, state.lang);
          return `
            <div class="honor-row">
              <div>
                <div class="honor-title">${esc(pick(h.title, state.lang))}</div>
                ${detail ? `<div class="honor-detail">${esc(detail)}</div>` : ''}
              </div>
              <span class="honor-year">${esc(pick(h.year, state.lang))}</span>
            </div>
          `;
        })
        .join('');
    }

    const leadershipEl = $('leadershipCard');
    if (leadershipEl) {
      const ld = data.leadership;
      const items = Array.isArray(ld)
        ? ld
        : ld && Array.isArray(ld.items)
        ? ld.items
        : [];
      if (items.length > 0) {
        const titleText =
          !Array.isArray(ld) && ld.title
            ? pick(ld.title, state.lang)
            : t(
                'lblLeadership',
                state.lang === 'zh' ? '学生工作与语言成绩' : 'Campus & Credentials'
              );
        const listHtml = items
          .map((item) => {
            if (!item) return '';
            if (typeof item === 'string') return `<li>${esc(item)}</li>`;
            if (Array.isArray(item)) return `<li>${renderSegments(item)}</li>`;
            if (item.segments || item.body) {
              const raw = item.segments || item.body;
              const segs = Array.isArray(raw)
                ? raw
                : raw[state.lang] || raw.en || raw.zh;
              return `<li>${renderSegments(segs)}</li>`;
            }
            if (item.en !== undefined || item.zh !== undefined) {
              const val =
                item[state.lang] !== undefined
                  ? item[state.lang]
                  : item.en !== undefined
                  ? item.en
                  : item.zh;
              return `<li>${Array.isArray(val) ? renderSegments(val) : esc(val)}</li>`;
            }
            if (item.text !== undefined) {
              const val =
                typeof item.text === 'object' && !Array.isArray(item.text)
                  ? item.text[state.lang] || item.text.en || item.text.zh
                  : item.text;
              return `<li>${Array.isArray(val) ? renderSegments(val) : esc(val)}</li>`;
            }
            const head = pick(item.title || item.role, state.lang);
            const sub = pick(item.detail || item.org || item.desc, state.lang);
            const period = pick(item.period || item.year, state.lang);
            const parts = [];
            if (head) parts.push(`<strong>${esc(head)}</strong>`);
            if (sub) parts.push(esc(sub));
            if (period) parts.push(`<span class="leadership-period">${esc(period)}</span>`);
            return parts.length ? `<li>${parts.join(' · ')}</li>` : '';
          })
          .filter(Boolean)
          .join('');

        leadershipEl.hidden = false;
        leadershipEl.innerHTML = `
          <h3 class="leadership-title">${esc(titleText)}</h3>
          <ul class="leadership-list">${listHtml}</ul>
        `;
      } else {
        leadershipEl.hidden = true;
      }
    }
  }

  /* ==================== Render: Publications ==================== */

  function iconForLinkKind(kind) {
    const k = String(kind || '').toLowerCase();
    if (k === 'repo' || k === 'github' || k === 'code') return ICONS.github;
    if (k === 'paper' || k === 'arxiv' || k === 'pdf') return ICONS.paper;
    if (k === 'npm' || k === 'package') return ICONS.npm;
    if (k === 'download' || k === 'release') return ICONS.download;
    return ICONS.external;
  }

  function renderPublications() {
    const data = getData();
    const grid = $('publicationsGrid');
    if (!grid || !data || !Array.isArray(data.publications)) return;

    grid.innerHTML = data.publications
      .map((pub) => {
        const metrics = Array.isArray(pub.metrics) ? pub.metrics : [];
        const tags = Array.isArray(pub.tags) ? pub.tags : [];
        const links = Array.isArray(pub.links) ? pub.links : [];
        const starText = pub.repo || pub.stars != null ? getStarText(pub.repo, pub.stars) : '';
        const authorsHtml = pub.authors
          ? `<div class="pub-authors">${renderSegments(pub.authors)}</div>`
          : '';

        return `
          <article class="pub-card${pub.featured ? ' featured' : ''}"${
            pub.id ? ` id="pub-${esc(pub.id)}"` : ''
          }>
            <div class="pub-top">
              <span class="pub-role">${esc(pick(pub.role, state.lang))}</span>
              <div class="oss-badges">
                <span class="pub-venue">${esc(pick(pub.venue, state.lang))}</span>
                ${
                  starText
                    ? `<span class="badge badge-star">${ICONS.star}<span${
                        pub.repo ? ` data-live-repo="${esc(pub.repo)}"` : ''
                      }>${esc(starText)}</span></span>`
                    : ''
                }
              </div>
            </div>
            <h3 class="pub-title">${esc(pick(pub.title, state.lang))}</h3>
            ${authorsHtml}
            <p class="pub-summary">${esc(pick(pub.summary, state.lang))}</p>
            ${
              metrics.length
                ? `<div class="pub-metrics">${metrics
                    .map(
                      (m) => `
                        <div class="pub-metric">
                          <div class="pub-metric-val">${esc(m.value)}</div>
                          <div class="pub-metric-lbl">${esc(pick(m.label, state.lang))}</div>
                        </div>
                      `
                    )
                    .join('')}</div>`
                : ''
            }
            <div class="pub-foot">
              <div class="pub-tags">
                ${tags.map((tg) => `<span class="tag">${esc(pick(tg, state.lang))}</span>`).join('')}
              </div>
              ${
                links.length
                  ? `<div class="pub-links">${links
                      .map((lnk, idx) => {
                        const kind = String(lnk.kind || '').toLowerCase();
                        let variant = 'btn-ghost';
                        if (kind === 'primary' || (pub.featured && idx === 0)) {
                          variant = 'btn-primary';
                        } else if (idx === 0 || kind === 'project') {
                          variant = 'btn-secondary';
                        }
                        return `<a class="btn btn-sm ${variant}" href="${safeUrl(
                          lnk.url
                        )}" target="_blank" rel="noopener noreferrer">${iconForLinkKind(
                          kind
                        )}<span>${esc(pick(lnk.label, state.lang))}</span></a>`;
                      })
                      .join('')}</div>`
                  : ''
              }
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ==================== Render: Open Source ==================== */

  function formatPrToggleLabel(isOpen, count) {
    const raw = isOpen
      ? t('hidePrs', state.lang === 'zh' ? '收起 PR 列表' : 'Hide merged PRs')
      : t('showPrs', state.lang === 'zh' ? '展开全部 PR' : 'Show merged PRs');
    if (raw.includes('{n}') || raw.includes('{count}')) {
      return raw.replace(/\{(n|count)\}/g, String(count));
    }
    if (!isOpen && !/\d/.test(raw) && count > 0) {
      return `${raw} (${count})`;
    }
    return raw;
  }

  function renderPrPills(item) {
    const nums = Array.isArray(item.prNumbers) ? item.prNumbers : [];
    const base = String(item.prBaseUrl || '').replace(/\/+$/, '');
    const fallbackBase = String(item.url || '').replace(/\/+$/, '') + '/pull';
    return nums
      .map((num) => {
        const href = `${base || fallbackBase}/${encodeURIComponent(String(num))}`;
        return `<a class="pr-pill" href="${safeUrl(href)}" target="_blank" rel="noopener noreferrer">#${esc(num)}</a>`;
      })
      .join('');
  }

  function renderOpensource() {
    const data = getData();
    const grid = $('opensourceGrid');
    if (!grid || !data || !Array.isArray(data.opensource)) return;

    const list = data.opensource;
    grid.innerHTML = list
      .map((item, idx) => {
        const isSpanTwo = idx === 2 || (list.length % 2 === 1 && idx === list.length - 1);
        const prNumbers = Array.isArray(item.prNumbers) ? item.prNumbers : [];
        const hasDrawerToggle = prNumbers.length > 4;
        const showInlinePrs = prNumbers.length > 0 && prNumbers.length <= 4;
        const isDrawerOpen = showInlinePrs || state.openPrDrawers.has(item.id);
        const bullets = Array.isArray(item.bullets) ? item.bullets : [];
        const starText = getStarText(item.repo, item.stars, item.starsDisplay);
        const roleText = pick(item.role, state.lang);
        const showAllPrsLink =
          Boolean(item.allPrsUrl) && (item.allPrsUrl !== item.url || prNumbers.length > 0);
        const viewAllPrsText = t('viewAllPrs', state.lang === 'zh' ? '全部 PR ↗' : 'View PRs ↗');
        const viewRepoText = t('viewRepo', state.lang === 'zh' ? '查看仓库 ↗' : 'Repository ↗');

        const iconHtml = isImagePath(item.icon)
          ? `<div class="oss-icon"><img src="${safeUrl(item.icon)}" alt="${esc(item.name)}" loading="lazy" decoding="async"></div>`
          : `<div class="oss-icon" aria-hidden="true">${ICONS.paper}</div>`;

        return `
          <article class="oss-card${isSpanTwo ? ' span-2' : ''}"${
            item.id ? ` id="oss-${esc(item.id)}"` : ''
          }>
            <div class="oss-head">
              <div>
                ${iconHtml}
                <div class="oss-title-wrap">
                  <h3 class="oss-name"><a href="${safeUrl(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.name)}</a></h3>
                  <div class="oss-sub">${esc(pick(item.subtitle, state.lang))}</div>
                </div>
              </div>
              <div class="oss-badges">
                ${roleText ? `<span class="badge badge-accent">${esc(roleText)}</span>` : ''}
                ${
                  starText
                    ? `<span class="badge badge-star">${ICONS.star}<span${
                        item.repo ? ` data-live-repo="${esc(item.repo)}"` : ''
                      }>${esc(starText)}</span></span>`
                    : ''
                }
                ${
                  prNumbers.length
                    ? `<span class="badge">${esc(prNumbers.length)} ${esc(
                        t('mergedLabel', state.lang === 'zh' ? '已合入 PR' : 'Merged PRs')
                      )}</span>`
                    : ''
                }
              </div>
            </div>
            <p class="oss-summary">${esc(pick(item.summary, state.lang))}</p>
            ${
              bullets.length
                ? `<ul class="oss-bullets">${bullets
                    .map((b) => `<li>${esc(pick(b, state.lang))}</li>`)
                    .join('')}</ul>`
                : ''
            }
            <div class="oss-actions">
              ${
                hasDrawerToggle
                  ? `<button type="button" class="pr-toggle" data-oss-id="${esc(
                      item.id
                    )}" aria-expanded="${String(isDrawerOpen)}"><span>${esc(
                      formatPrToggleLabel(isDrawerOpen, prNumbers.length)
                    )}</span>${isDrawerOpen ? ICONS.chevronUp : ICONS.chevronDown}</button>`
                  : ''
              }
              ${
                showAllPrsLink
                  ? `<a class="btn btn-sm btn-secondary" href="${safeUrl(
                      item.allPrsUrl
                    )}" target="_blank" rel="noopener noreferrer">${ICONS.pr}<span>${esc(
                      viewAllPrsText
                    )}</span></a>`
                  : ''
              }
              ${
                item.url
                  ? `<a class="btn btn-sm btn-ghost" href="${safeUrl(
                      item.url
                    )}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>${esc(
                      viewRepoText
                    )}</span></a>`
                  : ''
              }
            </div>
            ${
              prNumbers.length
                ? `<div class="pr-drawer${isDrawerOpen ? ' open' : ''}" data-drawer-for="${esc(
                    item.id
                  )}"${isDrawerOpen ? '' : ' hidden'}>${renderPrPills(item)}</div>`
                : ''
            }
          </article>
        `;
      })
      .join('');
  }

  function setupOpensourceInteractions() {
    const grid = $('opensourceGrid');
    if (!grid) return;

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.pr-toggle');
      if (!btn || !grid.contains(btn)) return;

      const ossId = btn.getAttribute('data-oss-id');
      if (!ossId) return;

      const card = btn.closest('.oss-card');
      const drawer = card ? card.querySelector('.pr-drawer') : null;
      const data = getData();
      const item =
        data && Array.isArray(data.opensource)
          ? data.opensource.find((x) => String(x.id) === String(ossId))
          : null;
      const count = item && Array.isArray(item.prNumbers) ? item.prNumbers.length : 0;

      const willOpen = !state.openPrDrawers.has(ossId);
      if (willOpen) {
        state.openPrDrawers.add(ossId);
      } else {
        state.openPrDrawers.delete(ossId);
      }

      if (drawer) {
        drawer.classList.toggle('open', willOpen);
        drawer.hidden = !willOpen;
      }
      btn.setAttribute('aria-expanded', String(willOpen));
      btn.innerHTML = `<span>${esc(formatPrToggleLabel(willOpen, count))}</span>${
        willOpen ? ICONS.chevronUp : ICONS.chevronDown
      }`;
    });
  }

  /* ==================== Render: Projects ==================== */

  function computeProjectCounts() {
    const data = getData() || {};
    const projects = Array.isArray(data.projects) ? data.projects : [];
    const hasSpotlight = Boolean(data.spotlightPlugin);
    const hasLifeOs = Boolean(data.spotlightLifeOs);
    const skillHubCount = data.skillHub
      ? Array.isArray(data.skillHub.items) && data.skillHub.items.length > 0
        ? data.skillHub.items.length
        : 1
      : 0;

    const countCat = (cat) => projects.filter((p) => p.category === cat).length;

    const agent = countCat('agent') + (hasSpotlight ? 1 : 0);
    const skills = countCat('skills') + skillHubCount;
    const desktop = countCat('desktop');
    const web = countCat('web') + (hasLifeOs ? 1 : 0);
    const all = projects.length + (hasSpotlight ? 1 : 0) + (hasLifeOs ? 1 : 0) + skillHubCount;

    return { all, agent, skills, desktop, web };
  }

  function renderProjectFilters() {
    const container = $('projectFilters');
    if (!container) return;

    const counts = computeProjectCounts();
    const tabs = [
      { id: 'all', key: 'filterAll', fallback: 'All' },
      { id: 'agent', key: 'filterAgent', fallback: 'Agent' },
      { id: 'skills', key: 'filterSkills', fallback: 'Skills' },
      { id: 'desktop', key: 'filterDesktop', fallback: 'Desktop' },
      { id: 'web', key: 'filterWeb', fallback: 'Web' },
    ];

    container.innerHTML = tabs
      .map((tab) => {
        const active = state.projectFilter === tab.id;
        return `
          <button type="button" role="tab" aria-selected="${String(
            active
          )}" class="filter-btn${active ? ' active' : ''}" data-filter="${esc(
            tab.id
          )}">
            <span>${esc(t(tab.key, tab.fallback))}</span>
            <span class="filter-count">${esc(counts[tab.id])}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderSpotlightPluginHtml(sp) {
    if (!sp) return '';
    const links = sp.links || {};
    const pageUrl =
      state.lang === 'en' ? links.pageEn || links.page : links.page || links.pageEn;
    const demoUrl =
      state.lang === 'en' ? links.demoEn || links.demo : links.demo || links.demoEn;
    const pills = Array.isArray(sp.pills) ? sp.pills : [];
    const starText = getStarText(sp.repo, sp.stars);
    const liveLabel = t('btnLive', state.lang === 'zh' ? '在线体验 ↗' : 'Live Page ↗');
    const sandboxLabel = t('btnSandbox', state.lang === 'zh' ? '在线沙盒 ↗' : 'Live Sandbox ↗');
    const repoLabel = t('btnRepo', state.lang === 'zh' ? '源码仓库 ↗' : 'GitHub ↗');
    const npmLabel = t('btnNpm', 'npm ↗');

    const iconHtml = isImagePath(sp.icon)
      ? `<div class="spotlight-icon"><img src="${safeUrl(sp.icon)}" alt="${esc(sp.name)}" loading="lazy" decoding="async"></div>`
      : `<div class="spotlight-icon" aria-hidden="true">${esc(sp.icon || getInitials(sp.name))}</div>`;

    const npmInfo = sp.npmPackage ? state.liveNpm[sp.npmPackage] : null;
    const versionText = npmInfo && npmInfo.version ? npmInfo.version : sp.version;
    const downloadsText =
      npmInfo && npmInfo.downloadsLabel ? npmInfo.downloadsLabel : sp.downloads;

    return `
      <article class="spotlight-card"${sp.id ? ` id="proj-${esc(sp.id)}"` : ''}>
        <div class="spotlight-head">
          <div>
            ${iconHtml}
            <div>
              <div class="spotlight-kicker">${esc(pick(sp.kicker, state.lang))}</div>
              <h3 class="spotlight-title">${esc(sp.name)}</h3>
            </div>
          </div>
          <div class="oss-badges">
            ${
              versionText
                ? `<span class="badge badge-accent"${
                    sp.npmPackage ? ` data-live-npm-version="${esc(sp.npmPackage)}"` : ''
                  }>${esc(versionText)}</span>`
                : ''
            }
            ${
              downloadsText
                ? `<span class="badge badge-gold">${ICONS.download}<span${
                    sp.npmPackage ? ` data-live-npm-downloads="${esc(sp.npmPackage)}"` : ''
                  }>${esc(downloadsText)}</span></span>`
                : ''
            }
            ${
              starText
                ? `<span class="badge badge-star">${ICONS.star}<span${
                    sp.repo ? ` data-live-repo="${esc(sp.repo)}"` : ''
                  }>${esc(starText)}</span></span>`
                : ''
            }
          </div>
        </div>
        <div class="spotlight-tagline">${esc(pick(sp.tagline, state.lang))}</div>
        <p class="spotlight-desc">${esc(pick(sp.summary, state.lang))}</p>
        ${
          pills.length
            ? `<div class="spotlight-pills">${pills
                .map((p) => {
                  const isDlPill = Boolean(p && typeof p === 'object' && p.npmDownloadsPill && sp.npmPackage);
                  const pillText =
                    isDlPill && downloadsText
                      ? state.lang === 'zh'
                        ? `${downloadsText} 累计下载`
                        : `${downloadsText} downloads`
                      : pick(p, state.lang);
                  return `<span class="tag"${
                    isDlPill ? ` data-live-npm-downloads-pill="${esc(sp.npmPackage)}"` : ''
                  }>${esc(pillText)}</span>`;
                })
                .join('')}</div>`
            : ''
        }
        <div class="spotlight-actions">
          ${
            pageUrl
              ? `<a class="btn btn-sm btn-primary" href="${safeUrl(
                  pageUrl
                )}" target="_blank" rel="noopener noreferrer">${
                  hasArrowGlyph(liveLabel) ? '' : ICONS.external
                }<span>${esc(liveLabel)}</span></a>`
              : ''
          }
          ${
            demoUrl
              ? `<a class="btn btn-sm btn-secondary" href="${safeUrl(
                  demoUrl
                )}" target="_blank" rel="noopener noreferrer">${
                  hasArrowGlyph(sandboxLabel) ? '' : ICONS.external
                }<span>${esc(sandboxLabel)}</span></a>`
              : ''
          }
          ${
            links.repo
              ? `<a class="btn btn-sm ${demoUrl ? 'btn-ghost' : 'btn-secondary'}" href="${safeUrl(
                  links.repo
                )}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>${esc(
                  repoLabel
                )}</span></a>`
              : ''
          }
          ${
            links.npm
              ? `<a class="btn btn-sm btn-ghost" href="${safeUrl(
                  links.npm
                )}" target="_blank" rel="noopener noreferrer">${ICONS.npm}<span>${esc(
                  npmLabel
                )}</span></a>`
              : ''
          }
        </div>
      </article>
    `;
  }

  function renderSkillHubHtml(sh) {
    if (!sh) return '';
    const items = Array.isArray(sh.items) ? sh.items : [];
    const starText = getStarText(sh.repo, sh.stars);
    const repoLabel = t('btnRepo', state.lang === 'zh' ? '源码仓库 ↗' : 'GitHub ↗');

    return `
      <article class="skillhub-card" id="proj-skill-hub">
        <div class="spotlight-head">
          <div>
            <div>
              <div class="spotlight-kicker">${esc(pick(sh.kicker, state.lang))}</div>
              <h3 class="spotlight-title">${esc(pick(sh.title, state.lang))}</h3>
            </div>
          </div>
          <div class="oss-badges">
            ${
              starText
                ? `<span class="badge badge-star">${ICONS.star}<span${
                    sh.repo ? ` data-live-repo="${esc(sh.repo)}"` : ''
                  }>${esc(starText)}</span></span>`
                : ''
            }
            ${
              sh.url
                ? `<a class="btn btn-sm btn-secondary" href="${safeUrl(
                    sh.url
                  )}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>${esc(
                    repoLabel
                  )}</span></a>`
                : ''
            }
          </div>
        </div>
        <p class="spotlight-desc">${esc(pick(sh.summary, state.lang))}</p>
        ${
          items.length
            ? `<div class="skillhub-grid">${items
                .map((item) => {
                  const rawDemo = item.demoLabel
                    ? pick(item.demoLabel, state.lang)
                    : t('btnLive', 'Demo');
                  const demoText = hasArrowGlyph(rawDemo) ? rawDemo : `${rawDemo} ↗`;
                  const extra = item.extraLink && item.extraLink.url ? item.extraLink : null;
                  return `
                    <div class="skill-item">
                      <div class="skill-item-head">
                        <h4 class="skill-item-name">${esc(pick(item.name, state.lang))}</h4>
                      </div>
                      <p class="skill-item-desc">${esc(pick(item.desc, state.lang))}</p>
                      <div class="skill-item-links">
                        ${
                          item.demoUrl
                            ? `<a href="${safeUrl(
                                item.demoUrl
                              )}" target="_blank" rel="noopener noreferrer">${esc(demoText)}</a>`
                            : ''
                        }
                        ${
                          item.repoUrl
                            ? `<a href="${safeUrl(
                                item.repoUrl
                              )}" target="_blank" rel="noopener noreferrer">${esc(repoLabel)}</a>`
                            : ''
                        }
                        ${
                          extra
                            ? `<a href="${safeUrl(
                                extra.url
                              )}" target="_blank" rel="noopener noreferrer">${esc(
                                pick(extra.label, state.lang)
                              )}</a>`
                            : ''
                        }
                      </div>
                    </div>
                  `;
                })
                .join('')}</div>`
            : ''
        }
      </article>
    `;
  }

  function renderProjects() {
    const data = getData();
    if (!data) return;

    renderProjectFilters();

    const filter = state.projectFilter;
    const spotlightEl = $('projectsSpotlight');
    if (spotlightEl) {
      const blocks = [];
      if ((filter === 'all' || filter === 'agent') && data.spotlightPlugin) {
        blocks.push(renderSpotlightPluginHtml(data.spotlightPlugin));
      }
      if ((filter === 'all' || filter === 'web') && data.spotlightLifeOs) {
        blocks.push(renderSpotlightPluginHtml(data.spotlightLifeOs));
      }
      if ((filter === 'all' || filter === 'skills') && data.skillHub) {
        blocks.push(renderSkillHubHtml(data.skillHub));
      }
      spotlightEl.innerHTML = blocks.join('');
    }

    const gridEl = $('projectsGrid');
    if (gridEl) {
      const allProjects = Array.isArray(data.projects) ? data.projects : [];
      const filtered =
        filter === 'all'
          ? allProjects
          : allProjects.filter((p) => p.category === filter);

      if (filtered.length === 0) {
        gridEl.innerHTML = '';
        return;
      }

      const liveLabel = t('btnLive', state.lang === 'zh' ? '在线体验 ↗' : 'Live Page ↗');
      const downloadLabel = t('btnDownload', state.lang === 'zh' ? 'macOS 下载 ↗' : 'macOS Release ↗');
      const repoLabel = t('btnRepo', state.lang === 'zh' ? '源码仓库 ↗' : 'GitHub ↗');

      gridEl.innerHTML = filtered
        .map((p) => {
          const iconHtml = isImagePath(p.icon)
            ? `<div class="proj-icon"><img src="${safeUrl(p.icon)}" alt="${esc(p.name)}" loading="lazy" decoding="async"></div>`
            : `<div class="proj-icon-fallback" aria-hidden="true">${esc(
                p.icon || getInitials(p.name)
              )}</div>`;

          const liveCount = getLiveStarCount(p.repo);
          const effectiveStars = liveCount !== null ? liveCount : Number(p.stars);
          const showStar = Number.isFinite(effectiveStars) && effectiveStars > 0;
          const tags = Array.isArray(p.tags) ? p.tags : [];

          return `
            <article class="proj-card"${p.id ? ` id="proj-${esc(p.id)}"` : ''}>
              <div class="proj-head">
                ${iconHtml}
                <div class="oss-title-wrap">
                  <div class="proj-kicker">${esc(pick(p.kicker, state.lang))}</div>
                  <h3 class="proj-title">${esc(p.name)}</h3>
                </div>
                <div class="oss-badges">
                  ${
                    showStar
                      ? `<span class="badge badge-star">${ICONS.star}<span${
                          p.repo ? ` data-live-repo="${esc(p.repo)}"` : ''
                        }>${esc(formatStars(effectiveStars))}</span></span>`
                      : p.repo
                      ? `<span class="badge badge-star" hidden>${ICONS.star}<span data-live-repo="${esc(
                          p.repo
                        )}"></span></span>`
                      : ''
                  }
                  ${p.lang ? `<span class="badge">${esc(p.lang)}</span>` : ''}
                </div>
              </div>
              <p class="proj-desc">${esc(pick(p.desc, state.lang))}</p>
              <div class="proj-foot">
                <div class="proj-tags">
                  ${tags.map((tg) => `<span class="tag">${esc(pick(tg, state.lang))}</span>`).join('')}
                </div>
                <div class="proj-links">
                  ${
                    p.liveUrl
                      ? `<a class="btn btn-sm btn-primary" href="${safeUrl(
                          p.liveUrl
                        )}" target="_blank" rel="noopener noreferrer"><span>${esc(
                          liveLabel
                        )}</span></a>`
                      : ''
                  }
                  ${
                    p.releaseUrl
                      ? `<a class="btn btn-sm btn-secondary" href="${safeUrl(
                          p.releaseUrl
                        )}" target="_blank" rel="noopener noreferrer">${ICONS.download}<span>${esc(
                          downloadLabel
                        )}</span></a>`
                      : ''
                  }
                  ${
                    p.url
                      ? `<a class="btn btn-sm ${
                          !p.liveUrl && !p.releaseUrl ? 'btn-secondary' : 'btn-ghost'
                        }" href="${safeUrl(
                          p.url
                        )}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>${esc(
                          repoLabel
                        )}</span></a>`
                      : ''
                  }
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }
  }

  function setupProjectFilters() {
    const container = $('projectFilters');
    if (!container) return;

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn[data-filter]');
      if (!btn || !container.contains(btn)) return;
      const next = btn.getAttribute('data-filter');
      if (!next || next === state.projectFilter) return;
      state.projectFilter = next;
      renderProjects();
    });
  }

  /* ==================== Render: Toolkit (inside #activity) ==================== */

  function renderToolkit() {
    const data = getData();
    const toolkit = data && data.toolkit;
    if (!toolkit) return;

    const groupsEl = $('toolkitGroups');
    if (groupsEl && Array.isArray(toolkit.groups)) {
      groupsEl.innerHTML = toolkit.groups
        .map((g) => {
          const items = Array.isArray(g.items) ? g.items : [];
          return `
            <div class="tk-group">
              <h3 class="tk-group-title">${esc(pick(g.title, state.lang))}</h3>
              <div class="tk-grid">
                ${items
                  .map((item) => {
                    const iconHtml = isImagePath(item.icon)
                      ? `<img src="${safeUrl(item.icon)}" alt="" width="44" height="44" loading="lazy" decoding="async">`
                      : item.icon
                      ? `<span aria-hidden="true">${esc(item.icon)}</span>`
                      : '';
                    const inner = `${iconHtml}<span>${esc(item.name)}</span>`;
                    if (item.url) {
                      return `<a class="tk-tile" href="${safeUrl(
                        item.url
                      )}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
                    }
                    return `<div class="tk-tile">${inner}</div>`;
                  })
                  .join('')}
              </div>
            </div>
          `;
        })
        .join('');
    }

    const pillarsEl = $('techPillars');
    if (pillarsEl && Array.isArray(toolkit.pillars)) {
      pillarsEl.innerHTML = toolkit.pillars
        .map(
          (p) => `
            <article class="pillar-card">
              <h3 class="pillar-title">${esc(pick(p.title, state.lang))}</h3>
              <p class="pillar-desc">${esc(pick(p.desc, state.lang))}</p>
            </article>
          `
        )
        .join('');
    }
  }

  /* ==================== Render: Activity & Heatmap ==================== */

  function formatContributionText(date, count) {
    const n = Number(count) || 0;
    if (n <= 0) {
      const noWord = t(
        'noContribWord',
        state.lang === 'zh' ? '无贡献记录 ·' : 'No contributions on'
      ).trim();
      return `${noWord} ${date}`;
    }
    let word = t('contribWord', state.lang === 'zh' ? '次贡献 ·' : 'contributions on').trim();
    if (state.lang === 'en' && n === 1) {
      word = word.replace(/\bcontributions\b/i, 'contribution');
    }
    return `${n.toLocaleString('en-US')} ${word} ${date}`;
  }

  function parseMonthIndex(dateStr) {
    if (typeof dateStr !== 'string') return -1;
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr.trim());
    if (!match) return -1;
    const m = parseInt(match[2], 10) - 1;
    return m >= 0 && m <= 11 ? m : -1;
  }

  function buildMonthLabelsPerWeek(weeks) {
    const monthNames = state.lang === 'zh' ? MONTHS_ZH : MONTHS_EN;
    const labels = new Array(weeks.length).fill('');
    let prevMonth = -1;
    let lastLabeledCol = -10;

    weeks.forEach((week, colIdx) => {
      if (!Array.isArray(week) || week.length === 0) return;
      const firstValid = week.find((d) => Array.isArray(d) && d[0]);
      const month = firstValid ? parseMonthIndex(firstValid[0]) : -1;
      if (month < 0 || month > 11) return;

      if (month !== prevMonth) {
        if (colIdx === 0) {
          // Skip col 0 if month switches within the first 2 columns to avoid overlapping labels
          const next2 = weeks[2] && weeks[2].find((d) => Array.isArray(d) && d[0]);
          const next2Month = next2 ? parseMonthIndex(next2[0]) : month;
          if (next2Month === month) {
            labels[colIdx] = monthNames[month];
            lastLabeledCol = colIdx;
          }
        } else if (colIdx - lastLabeledCol >= 3) {
          labels[colIdx] = monthNames[month];
          lastLabeledCol = colIdx;
        }
        prevMonth = month;
      }
    });

    return labels;
  }

  function renderActivity() {
    const data = getData();
    if (!data) return;

    const contrib = data.contributions || {};

    const statsEl = $('activityStats');
    if (statsEl) {
      const statItems = [
        { val: contrib.total, key: 'statTotal', fallback: 'Contributions' },
        { val: contrib.commits, key: 'statCommits', fallback: 'Commits' },
        { val: contrib.prs, key: 'statPrs', fallback: 'Pull Requests' },
        { val: contrib.repos, key: 'statRepos', fallback: 'Repositories' },
      ];
      statsEl.innerHTML = statItems
        .map(
          (s) => `
            <div class="act-stat">
              <div class="act-stat-val">${esc(formatStatNumber(s.val))}</div>
              <div class="act-stat-lbl">${esc(t(s.key, s.fallback))}</div>
            </div>
          `
        )
        .join('');
    }

    const weeks = Array.isArray(contrib.weeks) ? contrib.weeks : [];
    const monthsEl = $('heatmapMonths');
    if (monthsEl) {
      if (weeks.length > 0) {
        monthsEl.style.gridTemplateColumns = `repeat(${weeks.length}, var(--hm-size))`;
      }
      const monthLabels = buildMonthLabelsPerWeek(weeks);
      monthsEl.innerHTML = monthLabels
        .map((label) => `<span class="hm-month">${esc(label)}</span>`)
        .join('');
    }

    const gridEl = $('heatmapGrid');
    if (gridEl) {
      gridEl.innerHTML = weeks
        .map((week) => {
          const days = Array.isArray(week) ? week : [];
          return `<div class="hm-week">${days
            .map((day) => {
              if (!Array.isArray(day) || !day[0]) {
                return '<span class="hm-cell hm-l0" aria-hidden="true"></span>';
              }
              const date = String(day[0]);
              const count = Number(day[1]) || 0;
              const level = Math.max(0, Math.min(4, Number(day[2]) || 0));
              const label = formatContributionText(date, count);
              return `<span class="hm-cell hm-l${level}" tabindex="0" role="gridcell" data-date="${esc(
                date
              )}" data-count="${esc(count)}" aria-label="${esc(label)}"></span>`;
            })
            .join('')}</div>`;
        })
        .join('');
    }

    const languages = Array.isArray(data.languages) ? data.languages : [];
    const totalLang =
      languages.reduce((acc, item) => acc + (Number(item.count) || 0), 0) || 1;

    const barEl = $('languageBar');
    if (barEl) {
      barEl.innerHTML = languages
        .map((item) => {
          const pct = ((Number(item.count) || 0) / totalLang) * 100;
          const pctLabel = pct >= 1 ? `${pct.toFixed(1)}%` : `${pct.toFixed(2)}%`;
          return `<span class="lang-seg" style="width:${pct.toFixed(
            2
          )}%;background-color:${esc(item.color)}" title="${esc(item.name)}: ${esc(
            item.count
          )} (${pctLabel})"></span>`;
        })
        .join('');
    }

    const legendEl = $('languageLegend');
    if (legendEl) {
      legendEl.innerHTML = languages
        .map((item) => {
          const pct = (((Number(item.count) || 0) / totalLang) * 100).toFixed(1);
          return `
            <span class="lang-item">
              <span class="lang-dot" style="background-color:${esc(item.color)}"></span>
              <span>${esc(item.name)}</span>
              <span>${pct}%</span>
            </span>
          `;
        })
        .join('');
    }
  }

  function showHeatmapTooltip(cell) {
    const tooltip = $('heatmapTooltip');
    if (!tooltip || !cell) return;

    const date = cell.getAttribute('data-date');
    if (!date) return;
    const count = Number(cell.getAttribute('data-count')) || 0;

    tooltip.textContent = formatContributionText(date, count);
    if (state.tooltipUsesHidden) {
      tooltip.hidden = false;
    }
    tooltip.classList.add('visible', 'show', 'open');
    tooltip.setAttribute('aria-hidden', 'false');

    const computed = window.getComputedStyle(tooltip);
    if (computed.position === 'static') {
      tooltip.style.position = 'fixed';
    }
    tooltip.style.transform = 'none';

    const tipW = tooltip.offsetWidth || 160;
    const tipH = tooltip.offsetHeight || 28;
    const cellRect = cell.getBoundingClientRect();
    const pad = 8;

    let vpLeft = cellRect.left + cellRect.width / 2 - tipW / 2;
    vpLeft = Math.max(pad, Math.min(window.innerWidth - tipW - pad, vpLeft));

    let vpTop = cellRect.top - tipH - 10;
    if (vpTop < pad) {
      vpTop = cellRect.bottom + 10;
    }
    vpTop = Math.max(pad, Math.min(window.innerHeight - tipH - pad, vpTop));

    const finalPos = window.getComputedStyle(tooltip).position;
    if (finalPos === 'fixed') {
      tooltip.style.left = `${Math.round(vpLeft)}px`;
      tooltip.style.top = `${Math.round(vpTop)}px`;
    } else {
      const parent = tooltip.offsetParent || document.documentElement;
      const parentRect = parent.getBoundingClientRect();
      tooltip.style.left = `${Math.round(vpLeft - parentRect.left)}px`;
      tooltip.style.top = `${Math.round(vpTop - parentRect.top)}px`;
    }
  }

  function hideHeatmapTooltip() {
    const tooltip = $('heatmapTooltip');
    if (!tooltip) return;
    tooltip.classList.remove('visible', 'show', 'open');
    tooltip.setAttribute('aria-hidden', 'true');
    if (state.tooltipUsesHidden) {
      tooltip.hidden = true;
    }
  }

  function setupHeatmapInteractions() {
    const grid = $('heatmapGrid');
    const tooltip = $('heatmapTooltip');
    if (!grid || !tooltip) return;

    state.tooltipUsesHidden = tooltip.hasAttribute('hidden');
    let activeCell = null;

    grid.addEventListener('mouseover', (e) => {
      const cell = e.target.closest('.hm-cell[data-date]');
      if (!cell || !grid.contains(cell)) return;
      activeCell = cell;
      showHeatmapTooltip(cell);
    });

    grid.addEventListener('mousemove', (e) => {
      const cell = e.target.closest('.hm-cell[data-date]');
      if (!cell || !grid.contains(cell)) {
        if (activeCell) {
          activeCell = null;
          hideHeatmapTooltip();
        }
        return;
      }
      if (cell !== activeCell) {
        activeCell = cell;
      }
      showHeatmapTooltip(cell);
    });

    grid.addEventListener('focusin', (e) => {
      const cell = e.target.closest('.hm-cell[data-date]');
      if (!cell || !grid.contains(cell)) return;
      activeCell = cell;
      showHeatmapTooltip(cell);
    });

    grid.addEventListener('mouseleave', () => {
      activeCell = null;
      hideHeatmapTooltip();
    });

    grid.addEventListener('focusout', (e) => {
      const next = e.relatedTarget;
      if (!next || !grid.contains(next) || !next.classList.contains('hm-cell')) {
        activeCell = null;
        hideHeatmapTooltip();
      }
    });

    window.addEventListener(
      'scroll',
      () => {
        if (activeCell) {
          activeCell = null;
          hideHeatmapTooltip();
        }
      },
      { passive: true }
    );
  }

  /* ==================== Render: Footer ==================== */

  function renderFooter() {
    const data = getData();
    const linksEl = $('footerLinks');
    if (!linksEl || !data || !data.profile || !data.profile.links) return;

    const links = data.profile.links;
    const pkuEmail = stripMailto(links.pkuMail);
    const gmailEmail = stripMailto(links.gmail);
    const items = [];

    if (links.github) {
      items.push(
        `<a href="${safeUrl(links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`
      );
    }
    if (links.x) {
      items.push(
        `<a href="${safeUrl(links.x)}" target="_blank" rel="noopener noreferrer">X / Twitter</a>`
      );
    }
    if (links.zhihu) {
      items.push(
        `<a href="${safeUrl(links.zhihu)}" target="_blank" rel="noopener noreferrer">${state.lang === 'zh' ? '知乎' : 'Zhihu'}</a>`
      );
    }
    if (pkuEmail) {
      items.push(
        `<a href="mailto:${esc(pkuEmail)}" data-copy-email="${esc(pkuEmail)}">${esc(t('ctaCopyPku', 'PKU Mail'))}</a>`
      );
    }
    if (gmailEmail) {
      items.push(
        `<a href="mailto:${esc(gmailEmail)}" data-copy-email="${esc(gmailEmail)}">${esc(t('ctaCopyGmail', 'Gmail'))}</a>`
      );
    }
    if (links.cvEn) {
      items.push(
        `<a href="${safeUrl(links.cvEn)}" target="_blank" rel="noopener noreferrer">${esc(t('cvEn', 'Resume · EN (PDF)'))}</a>`
      );
    }
    if (links.cvZh) {
      items.push(
        `<a href="${safeUrl(links.cvZh)}" target="_blank" rel="noopener noreferrer">${esc(t('cvZh', '简历 · 中文 (PDF)'))}</a>`
      );
    }

    linksEl.innerHTML = items.join('');
  }

  /* ==================== Toast & Email Copy ==================== */

  function showToast(message) {
    const toast = $('toast');
    if (!toast) return;

    toast.textContent = message;
    if (state.toastUsesHidden) {
      toast.hidden = false;
    }
    toast.classList.add('show', 'visible');

    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
    }
    state.toastTimer = window.setTimeout(() => {
      toast.classList.remove('show', 'visible');
      if (state.toastUsesHidden) {
        toast.hidden = true;
      }
      state.toastTimer = null;
    }, 2200);
  }

  function copyWithTextareaFallback(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  async function copyEmailToClipboard(rawEmail) {
    const email = stripMailto(rawEmail);
    if (!email) return;

    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch (_) {
        copied = false;
      }
    }
    if (!copied) {
      copied = copyWithTextareaFallback(email);
    }

    const template = t(
      'copiedToast',
      state.lang === 'zh' ? '已复制到剪贴板：' : 'Copied to clipboard:'
    ).trim();
    let msg;
    if (template.includes('{email}')) {
      msg = template.replace(/\{email\}/g, email);
    } else if (/[:：]$/.test(template)) {
      msg = `${template} ${email}`;
    } else {
      msg = `${template}: ${email}`;
    }
    showToast(msg);
  }

  function setupEmailCopy() {
    const toast = $('toast');
    if (toast) {
      state.toastUsesHidden = toast.hasAttribute('hidden');
      if (!toast.hasAttribute('role')) toast.setAttribute('role', 'status');
      if (!toast.hasAttribute('aria-live')) toast.setAttribute('aria-live', 'polite');
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-copy-email]');
      if (!trigger) return;
      const email = trigger.getAttribute('data-copy-email');
      if (!email) return;
      e.preventDefault();
      copyEmailToClipboard(email);
    });
  }

  /* ==================== Live GitHub Star Refresh ==================== */

  function applyLiveStarsToDom() {
    document.querySelectorAll('[data-live-repo]').forEach((el) => {
      const repo = el.getAttribute('data-live-repo');
      const live = getLiveStarCount(repo);
      if (live === null) return;
      el.textContent = formatStars(live);
      if (live > 0 && el.parentElement && el.parentElement.hidden) {
        el.parentElement.hidden = false;
      }
    });
  }

  async function fetchRepoStars(repo) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), 6000) : null;
    try {
      const res = await window.fetch(`https://api.github.com/repos/${repo}`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller ? controller.signal : undefined,
      });
      if (!res.ok) return null;
      const json = await res.json();
      if (
        json &&
        typeof json.stargazers_count === 'number' &&
        Number.isFinite(json.stargazers_count)
      ) {
        return json.stargazers_count;
      }
      return null;
    } catch (_) {
      return null;
    } finally {
      if (timer) window.clearTimeout(timer);
    }
  }

  async function refreshLiveStars() {
    if (typeof window.fetch !== 'function') return;

    const cachedRaw = safeStorageGet(window.sessionStorage, STAR_CACHE_KEY);
    if (cachedRaw) {
      try {
        const parsed = JSON.parse(cachedRaw);
        if (
          parsed &&
          typeof parsed.ts === 'number' &&
          Date.now() - parsed.ts < STAR_CACHE_TTL_MS &&
          parsed.stars &&
          typeof parsed.stars === 'object'
        ) {
          Object.keys(parsed.stars).forEach((k) => {
            const v = parsed.stars[k];
            if (typeof v === 'number' && Number.isFinite(v)) {
              state.liveStars[k.toLowerCase()] = v;
            }
          });
          applyLiveStarsToDom();
          return;
        }
      } catch (_) {
        // Ignore corrupted cache
      }
    }

    const settled = await Promise.allSettled(
      LIVE_REPOS.map(async (repo) => {
        const count = await fetchRepoStars(repo);
        return { repo, count };
      })
    );

    const fresh = Object.create(null);
    settled.forEach((result) => {
      if (result.status !== 'fulfilled' || !result.value) return;
      const { repo, count } = result.value;
      if (typeof count === 'number' && Number.isFinite(count)) {
        const key = repo.toLowerCase();
        state.liveStars[key] = count;
        fresh[key] = count;
      }
    });

    safeStorageSet(
      window.sessionStorage,
      STAR_CACHE_KEY,
      JSON.stringify({ ts: Date.now(), stars: fresh })
    );

    applyLiveStarsToDom();
  }

  function formatDownloadsPlus(count) {
    if (typeof count !== 'number' || !Number.isFinite(count) || count < 0) return '';
    if (count >= 10000) {
      return `${Math.floor(count / 1000)}k+`;
    }
    if (count >= 1000) {
      return `${(Math.floor(count / 100) / 10).toFixed(1)}k+`;
    }
    return count.toLocaleString('en-US');
  }

  function formatIsoDateUtc(date) {
    return date.toISOString().slice(0, 10);
  }

  function applyLiveNpmToDom() {
    document.querySelectorAll('[data-live-npm-version]').forEach((el) => {
      const pkg = el.getAttribute('data-live-npm-version');
      const info = pkg ? state.liveNpm[pkg] : null;
      if (info && info.version) {
        el.textContent = info.version;
      }
    });

    document.querySelectorAll('[data-live-npm-downloads]').forEach((el) => {
      const pkg = el.getAttribute('data-live-npm-downloads');
      const info = pkg ? state.liveNpm[pkg] : null;
      if (info && info.downloadsLabel) {
        el.textContent = info.downloadsLabel;
      }
    });

    document.querySelectorAll('[data-live-npm-downloads-pill]').forEach((el) => {
      const pkg = el.getAttribute('data-live-npm-downloads-pill');
      const info = pkg ? state.liveNpm[pkg] : null;
      if (info && info.downloadsLabel) {
        el.textContent =
          state.lang === 'zh'
            ? `${info.downloadsLabel} 累计下载`
            : `${info.downloadsLabel} downloads`;
      }
    });
  }

  async function fetchJsonWithTimeout(url, timeoutMs) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller
      ? window.setTimeout(() => controller.abort(), timeoutMs || 6000)
      : null;
    try {
      const res = await window.fetch(url, {
        headers: { Accept: 'application/json' },
        signal: controller ? controller.signal : undefined,
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    } finally {
      if (timer) window.clearTimeout(timer);
    }
  }

  async function fetchNpmPackageStats(spec) {
    const pkgEncoded = encodeURIComponent(spec.name);
    const metaPromise = fetchJsonWithTimeout(
      `https://registry.npmjs.org/${pkgEncoded}/latest`,
      6000
    );

    const startDate = new Date(`${spec.since || '2026-12-16'}T00:00:00Z`);
    const endDate = new Date();
    const windows = [];
    let cursor = new Date(startDate.getTime());
    const STEP_DAYS = 500;
    while (cursor <= endDate) {
      const next = new Date(cursor.getTime() + STEP_DAYS * 86400000);
      const winEnd = next < endDate ? next : endDate;
      windows.push([formatIsoDateUtc(cursor), formatIsoDateUtc(winEnd)]);
      cursor = new Date(winEnd.getTime() + 86400000);
    }

    const dlPromise = Promise.all(
      windows.map(([s, e]) =>
        fetchJsonWithTimeout(
          `https://api.npmjs.org/downloads/point/${s}:${e}/${pkgEncoded}`,
          6000
        )
      )
    );

    const [meta, dlParts] = await Promise.all([metaPromise, dlPromise]);
    const result = {};

    if (meta && typeof meta.version === 'string' && meta.version.trim()) {
      const clean = meta.version.trim();
      result.version = clean.startsWith('v') ? clean : `v${clean}`;
    }

    if (
      Array.isArray(dlParts) &&
      dlParts.length > 0 &&
      dlParts.every((p) => p && typeof p.downloads === 'number' && Number.isFinite(p.downloads))
    ) {
      const total = dlParts.reduce((acc, p) => acc + p.downloads, 0);
      if (total >= (spec.minDownloads || 0)) {
        result.downloads = total;
        result.downloadsLabel = formatDownloadsPlus(total);
      }
    }

    return result.version || result.downloadsLabel ? result : null;
  }

  async function refreshLiveNpm() {
    if (typeof window.fetch !== 'function' || !LIVE_NPM_PACKAGES.length) return;

    const cachedRaw = safeStorageGet(window.sessionStorage, NPM_CACHE_KEY);
    if (cachedRaw) {
      try {
        const parsed = JSON.parse(cachedRaw);
        if (
          parsed &&
          typeof parsed.ts === 'number' &&
          Date.now() - parsed.ts < STAR_CACHE_TTL_MS &&
          parsed.packages &&
          typeof parsed.packages === 'object'
        ) {
          Object.keys(parsed.packages).forEach((k) => {
            if (parsed.packages[k] && typeof parsed.packages[k] === 'object') {
              state.liveNpm[k] = parsed.packages[k];
            }
          });
          applyLiveNpmToDom();
          return;
        }
      } catch (_) {
        // Ignore corrupted cache
      }
    }

    const settled = await Promise.allSettled(
      LIVE_NPM_PACKAGES.map(async (spec) => {
        const stats = await fetchNpmPackageStats(spec);
        return { name: spec.name, stats };
      })
    );

    const fresh = Object.create(null);
    settled.forEach((entry) => {
      if (entry.status !== 'fulfilled' || !entry.value || !entry.value.stats) return;
      state.liveNpm[entry.value.name] = entry.value.stats;
      fresh[entry.value.name] = entry.value.stats;
    });

    if (Object.keys(fresh).length > 0) {
      safeStorageSet(
        window.sessionStorage,
        NPM_CACHE_KEY,
        JSON.stringify({ ts: Date.now(), packages: fresh })
      );
      applyLiveNpmToDom();
    }
  }

  function scheduleLiveStars() {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(
        () => {
          refreshLiveStars();
          refreshLiveNpm();
        },
        { timeout: 1500 }
      );
    } else {
      window.setTimeout(() => {
        refreshLiveStars();
        refreshLiveNpm();
      }, 300);
    }
  }

  /* ==================== Header, Scroll-Spy, Reveal & Shortcuts ==================== */

  function setupHeaderControls() {
    const header = $('siteHeader');
    const navLinks = $('navLinks');
    const navToggle = $('navToggle');
    const langToggle = $('langToggle');
    const themeToggle = $('themeToggle');
    const cvMenuBtn = $('cvMenuBtn');
    const cvMenu = $('cvMenu');

    if (cvMenu) {
      state.cvMenuUsesHidden = cvMenu.hasAttribute('hidden');
      hydrateCvMenu();
    }

    if (header) {
      const updateHeaderScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 12);
      };
      updateHeaderScroll();
      window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    }

    if (langToggle) {
      langToggle.addEventListener('click', () => {
        toggleLang();
      });
    }

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
      });
    }

    if (cvMenuBtn && cvMenu) {
      cvMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setCvMenuOpen(!state.cvMenuOpen);
      });

      cvMenu.addEventListener('click', (e) => {
        if (e.target.closest('a')) {
          setCvMenuOpen(false);
        }
      });
    }

    if (navToggle && navLinks) {
      navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navLinks.classList.contains('open');
        setMobileNavOpen(!isOpen);
      });

      navLinks.addEventListener('click', (e) => {
        if (e.target.closest('a')) {
          setMobileNavOpen(false);
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (state.cvMenuOpen && cvMenu && cvMenuBtn) {
        if (!cvMenu.contains(e.target) && !cvMenuBtn.contains(e.target)) {
          setCvMenuOpen(false);
        }
      }
      if (
        navLinks &&
        navLinks.classList.contains('open') &&
        header &&
        !header.contains(e.target)
      ) {
        setMobileNavOpen(false);
      }
    });
  }

  function setupScrollSpy() {
    const navLinks = $('navLinks');
    if (!navLinks) return;

    const linkList = [];
    const seen = new Set();
    navLinks.querySelectorAll('a[href^="#"]').forEach((a) => {
      const id = (a.getAttribute('href') || '').slice(1).trim();
      if (!id || seen.has(id)) return;
      seen.add(id);
      linkList.push({ id, el: a });
    });

    if (linkList.length === 0) return;

    const sections = linkList
      .map(({ id }) => $(id))
      .filter((sec) => Boolean(sec))
      .sort((a, b) => {
        if (a === b) return 0;
        const pos = a.compareDocumentPosition(b);
        if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
        if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
        return 0;
      });
    if (sections.length === 0) return;

    const setActiveNav = (activeId) => {
      linkList.forEach(({ id, el }) => {
        const isActive = id === activeId;
        el.classList.toggle('active', isActive);
        if (isActive) {
          el.setAttribute('aria-current', 'location');
        } else {
          el.removeAttribute('aria-current');
        }
      });
    };

    const pickActiveSection = () => {
      if (window.scrollY < 40) {
        setActiveNav(null);
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveNav(sections[sections.length - 1].id);
        return;
      }
      const headerEl = $('siteHeader');
      const headerH = headerEl ? headerEl.offsetHeight || 66 : 66;
      const threshold = headerH + 94;
      let current = null;
      for (let i = 0; i < sections.length; i += 1) {
        if (sections[i].getBoundingClientRect().top <= threshold) {
          current = sections[i].id;
        }
      }
      setActiveNav(current);
    };

    pickActiveSection();
    window.addEventListener('scroll', pickActiveSection, { passive: true });
    window.addEventListener('resize', pickActiveSection, { passive: true });
    window.addEventListener('hashchange', () => {
      window.requestAnimationFrame(pickActiveSection);
    });
  }

  function setupScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (typeof IntersectionObserver !== 'function') {
      items.forEach((el) => el.setAttribute('data-reveal', 'visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => obs.observe(el));
  }

  function isEditableTarget(target) {
    if (!target || target.nodeType !== 1) return false;
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (target.isContentEditable) return true;
    return false;
  }

  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.cvMenuOpen) setCvMenuOpen(false);
        setMobileNavOpen(false);
        hideHeatmapTooltip();
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      if (isEditableTarget(e.target)) return;

      if (e.key === 't' || e.key === 'T') {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
      } else if (e.key === 'l' || e.key === 'L') {
        toggleLang();
      }
    });
  }

  /* ==================== Master Render & Lifecycle ==================== */

  function renderAllDynamic() {
    renderHero();
    renderNews();
    renderResearchThemes();
    renderPublications();
    renderAbout();
    renderOpensource();
    renderProjects();
    renderToolkit();
    renderActivity();
    renderFooter();
    applyLiveStarsToDom();
  }

  function applyLang(lang, persist) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    if (persist) {
      safeStorageSet(window.localStorage, LANG_STORAGE_KEY, state.lang);
      syncUrlLangParam(state.lang);
    }
    applyStaticI18n();
    renderAllDynamic();
  }

  function toggleLang() {
    applyLang(state.lang === 'zh' ? 'en' : 'zh', true);
  }

  function init() {
    if (!getData()) {
      console.warn('[caseclose] window.SITE_DATA is not loaded.');
      return;
    }

    state.theme = resolveInitialTheme();
    state.lang = resolveInitialLang();

    applyTheme(state.theme, false);
    setupHeaderControls();
    setupNewsToggle();
    setupOpensourceInteractions();
    setupProjectFilters();
    setupHeatmapInteractions();
    setupEmailCopy();
    setupKeyboardShortcuts();

    applyLang(state.lang, false);
    setupScrollSpy();
    setupScrollReveal();
    scheduleLiveStars();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
