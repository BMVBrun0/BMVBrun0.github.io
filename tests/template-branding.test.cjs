const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const root = path.join(__dirname, '..');

test('A customized brand reaches source HTML, internal routes and shared metadata', () => {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-template-'));
  try {
    for (const file of [
      'index.html', 'library.html', 'resume.html', 'recommendations.html', '404.html', 'robots.txt',
      'scripts/generate-pages.cjs', 'assets/js/project-deeplinks.js', 'assets/js/project-content.js',
      'assets/languages/pt-BR.json'
    ]) {
      const target = path.join(temporary, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(path.join(root, file), target);
    }
    const scope = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/data.js'), 'utf8'), scope);
    const config = scope.window.portfolioConfig;
    config.siteUrl = 'https://example.test/my-portfolio/';
    config.profile.name = 'Example Person';
    config.branding.logo = 'assets/custom/logo.svg';
    config.branding.logoAlt = 'Example & Company';
    config.branding.favicon = 'assets/custom/icon.png';
    config.branding.socialPreview = 'assets/custom/share.png';
    fs.writeFileSync(path.join(temporary, 'assets/js/data.js'), `window.portfolioConfig = ${JSON.stringify(config)};`);
    const generator = path.join(temporary, 'scripts/generate-pages.cjs');
    execFileSync(process.execPath, [generator]);
    for (const file of ['index.html', 'library.html', 'biblioteca/index.html', 'carreira/index.html', 'recomendacoes/index.html']) {
      const html = fs.readFileSync(path.join(temporary, file), 'utf8');
      assert.match(html, /src="assets\/js\/background.js/);
      assert.match(html, /class="brand-logo"[^>]*src="assets\/custom\/logo.svg"[^>]*alt="Example &amp; Company"/);
      assert.match(html, /rel="icon" href="assets\/custom\/icon.png" type="image\/png"/);
      assert.ok(html.includes('content="https://example.test/my-portfolio/assets/custom/share.png"'));
    }
    assert.match(fs.readFileSync(path.join(temporary, 'index.html'), 'utf8'), /property="og:image:type" content="image\/png"/);
    const project = fs.readFileSync(path.join(temporary, 'projetos/settasynk/index.html'), 'utf8');
    assert.match(project, /class="brand-logo"[^>]*src="assets\/custom\/logo.svg"/);
    assert.match(project, /rel="icon" href="assets\/custom\/icon.png"/);
    assert.match(project, /https:\/\/example.test\/my-portfolio\/projetos\/settasynk\//);
    execFileSync(process.execPath, [generator, '--check']);
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
});

test('The deferred background waits for configuration and honors the disabled flag', () => {
  let ready;
  let created = 0;
  const scope = {
    window: {},
    document: {
      readyState: 'interactive',
      addEventListener(event, callback) { if (event === 'DOMContentLoaded') ready = callback; },
      createElement() { created++; throw new Error('A disabled background must not create a canvas'); }
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/background.js'), 'utf8'), scope);
  assert.equal(created, 0);
  assert.equal(typeof ready, 'function');
  scope.window.portfolioConfig = { features: { spaceNetwork: 0 } };
  ready();
  assert.equal(scope.window.PortfolioBackground.init(), null);
  assert.equal(created, 0);
});
