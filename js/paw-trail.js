/* Spare Human Services paw-print trail (Dec 22, 2026)
   Mouse/touch leaves small alternating paw prints that fade out.
   Background-spirit effect: subtle, low opacity, pointer-events none,
   z-index below nav (100), mobile menu (1000) and overlays (999).
   Respects prefers-reduced-motion. No libraries. */
(function () {
  'use strict';
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var COLORS = ['#5eead4', '#fbbf24', '#38bdf8']; // teal, gold, sky (site palette)
  var SPAWN_DIST = 46;      // px of travel between paw prints
  var MAX_PAWS = 28;        // cap live nodes
  var LIFE_MS = 1150;       // fade lifetime

  var style = document.createElement('style');
  style.textContent =
    '.sh-paw{position:fixed;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;' +
    'pointer-events:none;z-index:60;opacity:0;will-change:transform,opacity;' +
    'animation:sh-paw-fade ' + LIFE_MS + 'ms ease-out forwards}' +
    '.sh-paw svg{display:block;width:100%;height:100%}' +
    '@keyframes sh-paw-fade{0%{opacity:0}18%{opacity:.55}100%{opacity:0}}';
  document.head.appendChild(style);

  // Simple paw: one pad ellipse + four toe ellipses.
  function pawSVG(color) {
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="' + color + '">' +
      '<ellipse cx="50" cy="68" rx="24" ry="19"/>' +
      '<ellipse cx="18" cy="42" rx="10" ry="14" transform="rotate(-18 18 42)"/>' +
      '<ellipse cx="39" cy="29" rx="10" ry="15" transform="rotate(-6 39 29)"/>' +
      '<ellipse cx="62" cy="29" rx="10" ry="15" transform="rotate(6 62 29)"/>' +
      '<ellipse cx="83" cy="42" rx="10" ry="14" transform="rotate(18 83 42)"/>' +
      '</svg>';
  }

  var lastX = null, lastY = null, step = 0, live = [];

  function spawn(x, y, angle) {
    var side = (step % 2 === 0) ? -1 : 1; // alternate left/right foot
    var perp = angle + Math.PI / 2;
    var ox = Math.cos(perp) * 11 * side;
    var oy = Math.sin(perp) * 11 * side;
    var el = document.createElement('div');
    el.className = 'sh-paw';
    el.innerHTML = pawSVG(COLORS[step % COLORS.length]);
    var deg = angle * 180 / Math.PI + 90; // paw toes point along travel
    var scale = 0.85 + (step % 3) * 0.12;
    el.style.transform = 'translate(' + (x + ox) + 'px,' + (y + oy) + 'px) rotate(' + deg + 'deg) scale(' + scale + ')';
    document.body.appendChild(el);
    live.push(el);
    if (live.length > MAX_PAWS) {
      var old = live.shift();
      if (old.parentNode) old.parentNode.removeChild(old);
    }
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      var i = live.indexOf(el);
      if (i >= 0) live.splice(i, 1);
    }, LIFE_MS + 60);
    step++;
  }

  function onMove(x, y) {
    if (lastX === null) { lastX = x; lastY = y; return; }
    var dx = x - lastX, dy = y - lastY;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < SPAWN_DIST) return;
    spawn(x, y, Math.atan2(dy, dx));
    lastX = x; lastY = y;
  }

  document.addEventListener('mousemove', function (e) { onMove(e.clientX, e.clientY); }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  document.addEventListener('touchend', function () { lastX = null; lastY = null; }, { passive: true });
})();
