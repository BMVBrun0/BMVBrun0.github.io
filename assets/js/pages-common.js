(() => {
  'use strict';

  const config = window.portfolioConfig || {};
  const qs = (selector, context = document) => context.querySelector(selector);
  const qsa = (selector, context = document) => [...context.querySelectorAll(selector)];

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function detectLocale() {
    const params = new URLSearchParams(location.search);
    const fromQuery = params.get('lang');
    if (fromQuery && config.locales?.includes(fromQuery)) {
      localStorage.setItem('portfolio-locale', fromQuery);
      return fromQuery;
    }
    const saved = localStorage.getItem('portfolio-locale');
    if (saved && config.locales?.includes(saved)) return saved;
    const lang = String(navigator.language || '').toLowerCase();
    if (lang.startsWith('pt')) return 'pt-BR';
    if (lang.startsWith('es')) return 'es';
    return 'en';
  }

  async function loadLocale(locale) {
    const file = config.localeFiles?.[locale] || config.localeFiles?.[config.defaultLocale];
    const response = await fetch(file);
    if (!response.ok) throw new Error(`Failed to load locale: ${file}`);
    return response.json();
  }

  function applyTheme() {
    const map = {
      background: '--bg', backgroundSoft: '--bg-soft', backgroundEnd: '--bg-end', text: '--text', muted: '--muted', accent: '--accent', accentSecondary: '--accent-2', accentTertiary: '--accent-3'
    };
    Object.entries(config.theme?.colors || {}).forEach(([key, value]) => {
      if (map[key] && value) document.documentElement.style.setProperty(map[key], value);
    });
    const rgbMap = { background: '--bg-rgb', accent: '--accent-rgb', accentSecondary: '--accent-2-rgb', accentTertiary: '--accent-3-rgb' };
    Object.entries(rgbMap).forEach(([key, variable]) => {
      const hex = config.theme?.colors?.[key]?.replace('#', '');
      if (hex && /^[0-9a-f]{6}$/i.test(hex)) {
        document.documentElement.style.setProperty(variable, [0, 2, 4].map((offset) => parseInt(hex.slice(offset, offset + 2), 16)).join(', '));
      }
    });
  }

  function galleryFor(project) {
    const configured = config.projectGalleries?.[project.image];
    const candidates = [project.image, ...(configured || []), ...(project.gallery || [])]
      .map((item) => typeof item === 'string' ? item : item?.src).filter(Boolean);
    return [...new Set(candidates)];
  }

  function companyName(title) {
    const raw = String(title || '');
    const parts = raw.split('·');
    return (parts[parts.length - 1] || raw).trim();
  }

  function bindLocaleSelect() {
    window.PortfolioNavigation.bind();
  }

  function fragment(id) {
    return location.pathname + location.search + '#' + encodeURIComponent(id);
  }

  function localizeSharedHeader(data, currentPage) {
    window.PortfolioNavigation.localize(data, detectLocale(), currentPage);
    const skip = qs('.skip-link');
    if (skip) {
      skip.href = fragment('main-content');
      skip.textContent = data.accessibility.skipToContent;
    }
    renderSharedFooter(data);
    initPageNetworkBackground();
  }


  function renderSharedFooter(data) {
    const footer = qs('[data-shared-footer]');
    if (!footer) return;
    const year = new Date().getFullYear();
    const rights = data?.footer?.rights || 'Todos os direitos reservados.';
    const backToTop = data?.footer?.backToTop || 'Voltar ao topo';
    const creditLabel = data.footer.credit;
    footer.innerHTML = `
      <div class="container footer-shell">
        <p id="footer-copy">© <span id="current-year">${year}</span> ${escapeHtml(config.profile?.name || 'Bruno Getten Triches')}. ${escapeHtml(rights)}</p>
        <a href="${escapeHtml(fragment('topo'))}" class="back-top" id="footer-back-top">${escapeHtml(backToTop)}</a>
        <div class="bm-template-credit" id="bm-template-credit" aria-label="${escapeHtml(creditLabel)}">
          <img class="bm-template-credit__logo" src="${escapeHtml(config.branding?.logo || 'assets/img/brand/logo-light.svg')}" alt="${escapeHtml(config.branding?.logoAlt || 'Logo BM')}" loading="lazy" decoding="async">
          <span class="bm-template-credit__text">
            <span>${escapeHtml(creditLabel)}</span>
            <strong class="bm-template-credit__name">${escapeHtml(config.profile?.name || 'Bruno Getten Triches')}</strong>
            <span aria-hidden="true">·</span>
            <a class="bm-template-credit__email" href="mailto:trichesbruno@gmail.com">trichesbruno@gmail.com</a>
          </span>
        </div>
      </div>`;
  }

  function initPageNetworkBackground() {
    window.PortfolioBackground?.init();
  }

  function setBranding() {
    qsa('[data-page-logo]').forEach((img) => {
      img.src = config.branding?.logo || 'assets/img/brand/logo-light.svg';
      img.alt = config.branding?.logoAlt || config.profile?.name || 'Bruno Getten Triches';
    });
  }

  function uniqueTechnologies(projects) {
    const values = new Set();
    projects.forEach((project) => {
      (project.stack || []).forEach((item) => values.add(String(item).trim()));
      (project.details?.technologies || []).forEach((item) => values.add(String(item?.name || '').trim()));
    });
    values.delete('');
    return [...values];
  }

  window.PortfolioPages = {
    config,
    qs,
    qsa,
    escapeHtml,
    detectLocale,
    loadLocale,
    applyTheme,
    galleryFor,
    fragment,
    companyName,
    bindLocaleSelect,
    localizeSharedHeader,
    setBranding,
    renderSharedFooter,
    initPageNetworkBackground,
    uniqueTechnologies
  };
})();
