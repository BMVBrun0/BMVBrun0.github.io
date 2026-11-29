(() => {
  'use strict';

  function escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function galleryFor(project, config) {
    const configured = config.projectGalleries?.[project.image] || [];
    const items = [project.image, ...configured, ...(project.gallery || [])]
      .map((item) => typeof item === 'string' ? item : item?.src).filter(Boolean);
    return [...new Set(items)];
  }

  function render(project, data, config, pagePath = '') {
    const labels = data.projectPage;
    const { modal } = data;
    const details = project.details || {};
    const stack = project.stack || [];
    const gallery = galleryFor(project, config);
    const slug = window.PortfolioProjectLinks.slugFor(project);
    const visit = window.PortfolioProjectLinks.accessUrl(project, config);
    const category = data.categories.find((item) => item.id === project.category)?.label;
    const heading = (id, label) => `<h2 id="${id}">${escape(label)}</h2>`;
    const sections = [
      ['overview', modal.overviewTab, 'bi-file-earmark-text-fill'],
      ...(gallery.length ? [['images', modal.imagesTab, 'bi-image-fill']] : []),
      ...(details.technicalSpecs?.length || details.technologies?.length ? [['technical', modal.technicalTab, 'bi-gear-fill']] : [])
    ];

    function renderList(items) {
      return items.map((item) => `<li>${escape(typeof item === 'string' ? item : item.label || item.value)}</li>`).join('');
    }

    const prices = (details.pricing || []).map((item) => {
      if (typeof item === 'string') return `<li>${escape(item)}</li>`;
      return `<li><strong>${escape(item.name || item.title)} ${escape(item.price)}</strong>
        ${item.description ? `<p>${escape(item.description)}</p>` : ''}
        ${item.items?.length ? `<ul>${renderList(item.items)}</ul>` : ''}</li>`;
    }).join('');

    function imageLink(src, index, className) {
      const title = `${labels.open} ${index + 1}`;
      return `<a class="${className}" href="${escape(src)}" data-gallery-index="${index}" aria-label="${escape(title)}">
        <img src="${escape(src)}" alt="${escape(project.title)} — ${escape(labels.image)} ${index + 1}" decoding="async"${index ? ' loading="lazy"' : ''}>
        ${className === 'project-cover' ? `<span class="project-cover-hint"><i class="bi bi-zoom-in" aria-hidden="true"></i> ${escape(labels.enlarge)}</span>` : ''}
      </a>`;
    }

    return `
      <a class="project-back" href="biblioteca/"><i class="bi bi-grid" aria-hidden="true"></i> ${escape(labels.back)}</a>
      <header class="project-heading">
        <div class="project-heading-copy">
          ${category ? `<span class="project-category">${escape(category)}</span>` : ''}
          <h1>${escape(project.title)}</h1>
          <p>${escape(project.description)}</p>
          ${stack.length ? `<ul class="project-stack">${renderList(stack)}</ul>` : ''}
          ${visit ? `<div class="project-actions"><a class="project-visit" href="${escape(visit)}" data-track="project_external_click" data-content-id="${slug}"><i class="bi bi-window" aria-hidden="true"></i> ${escape(data.projectsSection.accessCta)}</a></div>` : ''}
        </div>
        ${gallery.length ? imageLink(gallery[0], 0, 'project-cover') : ''}
      </header>
      <nav class="project-sections" aria-label="${escape(modal.tabsLabel)}">
        ${sections.map(([id, label, icon]) => `<a href="${escape(pagePath)}#${id}"><i class="bi ${icon}" aria-hidden="true"></i> ${escape(label)}</a>`).join('')}
      </nav>
      <section class="project-section project-overview" aria-labelledby="overview">
        ${heading('overview', modal.overviewTab)}
        <div class="project-section-copy">
        <p>${escape(details.description || project.description)}</p>
        ${details.features?.length ? `<h3>${escape(modal.featuresTitle)}</h3><ul class="project-features">${renderList(details.features)}</ul>` : ''}
        ${prices ? `<h3>${escape(modal.pricingTitle)}</h3><ul>${prices}</ul>` : ''}
        </div>
      </section>
      ${gallery.length ? `<section class="project-section" aria-labelledby="images">
        ${heading('images', modal.imagesTab)}
        <div class="project-gallery" role="region" aria-label="${escape(modal.imagesTab)}" aria-roledescription="${escape(labels.carousel)}">
          <div class="project-gallery-toolbar">
            <p>${escape(labels.galleryHint)}</p>
            <div class="project-gallery-controls">
              <button type="button" data-gallery-prev aria-label="${escape(modal.previousLabel)}" aria-controls="project-screenshots" hidden><i class="bi bi-chevron-left" aria-hidden="true"></i></button>
              <span data-gallery-count role="status" aria-live="polite" aria-atomic="true">${escape(labels.image)} 1 / ${gallery.length}</span>
              <button type="button" data-gallery-next aria-label="${escape(modal.nextLabel)}" aria-controls="project-screenshots" hidden><i class="bi bi-chevron-right" aria-hidden="true"></i></button>
            </div>
          </div>
          <div class="project-screenshots" id="project-screenshots" tabindex="0" aria-label="${escape(labels.galleryNavigation)}">${gallery.map((src, index) => imageLink(src, index, 'project-shot')).join('')}</div>
          ${gallery.length > 1 ? `<div class="project-thumbnails" aria-label="${escape(labels.chooseImage)}" hidden>${gallery.map((src, index) => `<button type="button" data-gallery-select="${index}" aria-label="${escape(labels.image)} ${index + 1}" aria-controls="project-screenshots"${index === 0 ? ' aria-current="true"' : ''}><img src="${escape(src)}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>` : ''}
        </div>
      </section>` : ''}
      ${sections.some(([id]) => id === 'technical') ? `<section class="project-section project-technical" aria-labelledby="technical">
        ${heading('technical', modal.technicalTab)}
        <p class="project-section-intro">${escape(modal.technicalDescription)}</p>
        ${details.technicalSpecs?.length ? `<h3>${escape(modal.technicalDecisionsTitle)}</h3><dl class="project-specs">${details.technicalSpecs.map((item) =>
          typeof item === 'string' ? `<dt>${escape(modal.technicalTitle)}</dt><dd>${escape(item)}</dd>` :
            `<dt>${escape(item.label)}</dt><dd>${escape(item.value || item.description)}</dd>`).join('')}</dl>` : ''}
        ${details.technologies?.length ? `<h3>${escape(modal.technologiesTitle)}</h3><dl class="project-technologies">${details.technologies.map((item) =>
          typeof item === 'string' ? `<dt>${escape(item)}</dt><dd></dd>` :
            `<dt>${escape(item.name || item.label)}</dt><dd>${escape(item.description || item.detail)}</dd>`).join('')}</dl>` : ''}
      </section>` : ''}
      <dialog class="photo-viewer" aria-label="${escape(modal.imagesTab)}">
        <div class="photo-toolbar">
          <div class="photo-pagination">
            <button type="button" data-photo-prev aria-label="${escape(modal.previousLabel)}"><i class="bi bi-caret-left-fill" aria-hidden="true"></i></button>
            <span data-photo-count aria-live="polite"></span>
            <button type="button" data-photo-next aria-label="${escape(modal.nextLabel)}"><i class="bi bi-caret-right-fill" aria-hidden="true"></i></button>
          </div>
          <div class="photo-actions">
            <button type="button" data-photo-zoom aria-pressed="false" aria-label="${escape(labels.zoom)}"><i class="bi bi-plus-circle-fill" aria-hidden="true"></i></button>
            <a data-photo-original target="_blank" rel="noopener" aria-label="${escape(labels.original)}"><i class="bi bi-arrow-up-right-circle-fill" aria-hidden="true"></i></a>
            <button type="button" data-photo-close autofocus aria-label="${escape(modal.closeLabel)}"><i class="bi bi-x-circle-fill" aria-hidden="true"></i></button>
          </div>
        </div>
        <div class="photo-stage"><img alt=""><p hidden role="status">${escape(modal.unavailableTitle)}</p></div>
      </dialog>`.replace(/[ \t]+$/gm, '');
  }

  window.PortfolioProjectContent = { render, galleryFor, escape };
})();
