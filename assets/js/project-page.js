(async () => {
  'use strict';

  const P = window.PortfolioPages;
  const root = document.querySelector('[data-project]');
  const locale = P.detectLocale();
  P.applyTheme();
  P.setBranding();
  P.bindLocaleSelect();
  let data;
  try {
    data = await P.loadLocale(locale);
  } catch (error) {
    console.warn(error);
  }
  if (data) {
    const project = data.projects.find((item) => window.PortfolioProjectLinks.slugFor(item) === root.dataset.project);
    if (project) {
      document.documentElement.lang = locale;
      document.title = `${project.title} | ${P.config.profile.name}`;
      window.PortfolioNavigation.localize(data, locale, 'library');
      if (locale !== 'pt-BR') {
        root.innerHTML = window.PortfolioProjectContent.render(project, data, P.config, location.pathname + location.search);
      }
      const skip = document.querySelector('.skip-link');
      skip.textContent = data.accessibility.skipToContent;
      skip.href = P.fragment('main-content');
      root.querySelectorAll('.project-sections a').forEach((link) => {
        link.href = P.fragment(link.hash.slice(1));
      });
    }
  }

  const viewer = root.querySelector('dialog');
  const stage = viewer.querySelector('.photo-stage');
  const image = stage.querySelector('img');
  const original = viewer.querySelector('[data-photo-original]');
  const status = viewer.querySelector('[data-photo-count]');
  const previous = viewer.querySelector('[data-photo-prev]');
  const next = viewer.querySelector('[data-photo-next]');
  const close = viewer.querySelector('[data-photo-close]');
  const zoom = viewer.querySelector('[data-photo-zoom]');
  const screenshots = [...root.querySelectorAll('.project-shot')];
  const track = root.querySelector('.project-screenshots');
  const thumbs = [...root.querySelectorAll('[data-gallery-select]')];
  const galleryCount = root.querySelector('[data-gallery-count]');
  let galleryIndex = 0;
  let scrollFrame;
  let index = 0;
  let trigger;
  let touchStart;

  function updateGallery(number) {
    galleryIndex = number;
    if (galleryCount) galleryCount.textContent = `${data?.projectPage.image || ''} ${number + 1} / ${screenshots.length}`.trim();
    thumbs.forEach((thumb, i) => {
      if (i === number) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
    const selected = thumbs[number];
    if (selected) {
      const strip = selected.parentElement;
      const left = selected.offsetLeft - strip.offsetLeft;
      if (left < strip.scrollLeft || left + selected.offsetWidth > strip.scrollLeft + strip.clientWidth) {
        strip.scrollTo({ left: left - (strip.clientWidth - selected.offsetWidth) / 2, behavior: 'instant' });
      }
    }
  }

  function selectImage(number) {
    if (!track || !screenshots.length) return;
    const selected = (number + screenshots.length) % screenshots.length;
    // Native scroll snapping also supports touch and trackpads without intercepting gestures.
    track.scrollTo({ left: screenshots[selected].offsetLeft - screenshots[0].offsetLeft, behavior: 'instant' });
    updateGallery(selected);
  }

  if (track) {
    const multiple = screenshots.length > 1;
    root.querySelectorAll('[data-gallery-prev], [data-gallery-next], .project-thumbnails').forEach((control) => { control.hidden = !multiple; });
    root.querySelector('[data-gallery-prev]')?.addEventListener('click', () => selectImage(galleryIndex - 1));
    root.querySelector('[data-gallery-next]')?.addEventListener('click', () => selectImage(galleryIndex + 1));
    thumbs.forEach((thumb, number) => thumb.addEventListener('click', () => selectImage(number)));
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const width = screenshots[0]?.getBoundingClientRect().width || 1;
        const number = Math.max(0, Math.min(screenshots.length - 1, Math.round(track.scrollLeft / width)));
        if (number !== galleryIndex) updateGallery(number);
      });
    }, { passive: true });
    track.addEventListener('keydown', (event) => {
      // Enter on a screenshot continues to open the large viewer.
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const number = event.key === 'Home' ? 0 : event.key === 'End' ? screenshots.length - 1 : galleryIndex + (event.key === 'ArrowLeft' ? -1 : 1);
      selectImage(number);
      // Keep focus on the visible image when keyboard navigation starts on an image link.
      if (event.target.closest('.project-shot')) screenshots[galleryIndex].focus({ preventScroll: true });
    });
  }

  function setZoom(active) {
    stage.classList.toggle('is-zoomed', active);
    stage.tabIndex = active ? 0 : -1;
    zoom.setAttribute('aria-pressed', String(active));
    zoom.querySelector('i').classList.toggle('bi-plus-circle-fill', !active);
    zoom.querySelector('i').classList.toggle('bi-dash-circle-fill', active);
    stage.scrollTo(0, 0);
  }

  function show(number) {
    setZoom(false);
    index = (number + screenshots.length) % screenshots.length;
    const link = screenshots[index];
    image.hidden = true;
    stage.querySelector('p').hidden = true;
    image.src = link.href;
    image.alt = `${root.querySelector('h1').textContent} · ${index + 1}`;
    original.href = link.href;
    status.textContent = `${index + 1} / ${screenshots.length}`;
  }

  root.addEventListener('click', (event) => {
    const link = event.target.closest('[data-gallery-index]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    trigger = link;
    show(Number(link.dataset.galleryIndex));
    viewer.showModal();
    document.body.classList.add('photo-open');
    window.PortfolioAnalytics?.track('project_gallery_open', { content_id: root.dataset.project });
  });

  previous.hidden = next.hidden = screenshots.length < 2;
  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  close.addEventListener('click', () => viewer.close());
  zoom.addEventListener('click', () => setZoom(!stage.classList.contains('is-zoomed')));
  viewer.addEventListener('close', () => {
    document.body.classList.remove('photo-open');
    if (trigger?.classList.contains('project-shot')) {
      selectImage(index);
      trigger = screenshots[index];
    }
    trigger?.focus({ preventScroll: true });
  });
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', (event) => {
    if (!stage.classList.contains('is-zoomed') && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  stage.addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener('touchend', (event) => {
    if (!touchStart || stage.classList.contains('is-zoomed') || event.touches.length || (window.visualViewport?.scale || 1) > 1) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });
  stage.addEventListener('touchcancel', () => { touchStart = null; });
  image.addEventListener('load', () => { image.hidden = false; });
  image.addEventListener('error', () => { stage.querySelector('p').hidden = false; });
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
