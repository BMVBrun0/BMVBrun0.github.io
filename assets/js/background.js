(() => {
  'use strict';
  let instance;

  function init() {
    if (instance) return instance;
    const config = window.portfolioConfig || {};
    if (config.features?.spaceNetwork === 0 || config.features?.spaceNetwork === false) return null;
    const cfg = config.experience?.spaceNetwork || {};
    const number = (key, fallback, min, max) => Number.isFinite(Number(cfg[key]))
      ? Math.min(max, Math.max(min, Number(cfg[key]))) : fallback;
    const canvas = document.createElement('canvas');
    canvas.className = 'page-network-background';
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return null;
    document.body.prepend(canvas);
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    let frame = 0, width = 1, height = 1, last = -Infinity, points = [], palette = [], enabled = true;
    const staticOnly = () => reduceMotion.matches || connection?.saveData;
    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      palette = ['--accent', '--accent-2', '--accent-3'].map((key, i) =>
        styles.getPropertyValue(key).trim() || ['#7560cf', '#4d5abf', '#b9b3ff'][i]);
    };
    const seeded = (index) => {
      const value = Math.sin(index * 9283.173 + 17.31) * 43758.5453;
      return value - Math.floor(value);
    };
    function rebuild() {
      width = Math.max(1, innerWidth);
      height = Math.max(1, innerHeight);
      const dpr = Math.min(devicePixelRatio || 1, number('maxDevicePixelRatio', 1.25, .5, 2));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = Array.from({ length: Math.floor(width < 700 ? number('nodesMobile', 28, 0, 180) : number('nodesDesktop', 54, 0, 180)) }, (_, i) => ({
        baseX: seeded(i * 5 + 1) * width, baseY: seeded(i * 5 + 2) * height,
        phase: seeded(i * 5 + 3) * Math.PI * 2,
        speed: .00008 + seeded(i * 5 + 4) * .00011,
        size: 1 + seeded(i * 5 + 5) * 2.2, color: i % 3, x: 0, y: 0
      }));
      readPalette();
    }
    function draw(time) {
      frame = 0;
      if (!enabled || document.hidden) return;
      const moving = !staticOnly();
      // Background decoration needs fewer updates than interactive content.
      const interval = 1000 / (width < 700 ? number('fpsMobile', 20, 1, 60) : number('fpsDesktop', 30, 1, 60));
      if (moving && time - last < interval - 1) {
        frame = requestAnimationFrame(draw);
        return;
      }
      last = time;
      ctx.clearRect(0, 0, width, height);
      const drift = number('drift', 12, 0, 100);
      const lineOpacity = number('lineOpacity', .18, 0, 1);
      const pointOpacity = number('pointOpacity', .46, 0, 1);
      for (const point of points) {
        point.x = point.baseX + (moving ? Math.sin(time * point.speed + point.phase) * drift : 0);
        point.y = point.baseY + (moving ? Math.cos(time * point.speed * .82 + point.phase) * drift : 0);
      }
      const distanceLimit = width < 700 ? number('connectionDistanceMobile', 128, 1, 600) : number('connectionDistanceDesktop', 172, 1, 600);
      ctx.lineWidth = .8;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j], dx = a.x - b.x, dy = a.y - b.y;
          const squared = dx * dx + dy * dy;
          if (squared > distanceLimit * distanceLimit) continue;
          ctx.globalAlpha = (1 - Math.sqrt(squared) / distanceLimit) * lineOpacity;
          ctx.strokeStyle = palette[(a.color + b.color) % palette.length];
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      for (const point of points) {
        ctx.globalAlpha = pointOpacity;
        ctx.fillStyle = palette[point.color];
        ctx.beginPath(); ctx.arc(point.x, point.y, point.size, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (moving) frame = requestAnimationFrame(draw);
    }
    function start() {
      if (!enabled || frame || document.hidden) return;
      last = -Infinity;
      frame = requestAnimationFrame(draw);
    }
    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
    function resize() { stop(); rebuild(); start(); }
    instance = {
      stage: canvas,
      start() { enabled = true; canvas.classList.remove('is-paused'); start(); },
      stop() { enabled = false; canvas.classList.add('is-paused'); stop(); },
      syncColors() { readPalette(); if (staticOnly()) { stop(); start(); } }
    };
    rebuild(); start();
    let resizeFrame = 0;
    addEventListener('resize', () => {
      if (resizeFrame) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        if (width !== innerWidth || height !== innerHeight) resize();
      });
    }, { passive: true });
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    reduceMotion.addEventListener?.('change', resize);
    connection?.addEventListener?.('change', resize);
    addEventListener('portfolio:experience-theme-change', instance.syncColors);
    return instance;
  }
  window.PortfolioBackground = { init };
  // Deferred scripts can run while readyState is interactive, before data.js.
  if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
