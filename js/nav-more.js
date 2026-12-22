(function () {
  var wrap = document.querySelector('.nav-more');
  if (!wrap) return;
  var btn = wrap.querySelector('.nav-more-btn');
  var menu = wrap.querySelector('.nav-more-menu');
  if (!btn || !menu) return;

  function isDesktop() { return window.innerWidth > 768; }
  function setOpen(open) {
    wrap.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function isOpen() { return wrap.classList.contains('open'); }

  btn.addEventListener('click', function () { setOpen(!isOpen()); });
  wrap.addEventListener('mouseenter', function () { if (isDesktop()) setOpen(true); });
  wrap.addEventListener('mouseleave', function () { if (isDesktop()) setOpen(false); });
  document.addEventListener('click', function (e) {
    if (isOpen() && !wrap.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) { setOpen(false); btn.focus(); }
  });
  btn.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      var first = menu.querySelector('a');
      if (first) setTimeout(function () { first.focus(); }, 60);
    }
  });
  menu.addEventListener('keydown', function (e) {
    var links = Array.prototype.slice.call(menu.querySelectorAll('a'));
    var i = links.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
  });
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setOpen(false); });
  });
  window.addEventListener('resize', function () { if (!isDesktop()) setOpen(false); });
})();
