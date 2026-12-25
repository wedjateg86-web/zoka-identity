// Zooka identity mockups — small enhancements only, no build, no dependencies.
document.addEventListener('DOMContentLoaded', function () {
  // 1) soft shadow on sticky headers after scroll
  var heads = document.querySelectorAll('header.main, header.dark, nav.main');
  function onScroll() {
    var y = window.scrollY;
    heads.forEach(function (h) {
      if (h.tagName === 'NAV') return;
      h.style.boxShadow = y > 8 ? '0 8px 24px rgba(0,0,0,.10)' : 'none';
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3) demo pages: keep in-page links inert so the mockup never jumps to a dead page
  document.querySelectorAll('a[href="#"]').forEach(function (a) {
    a.addEventListener('click', function (ev) { ev.preventDefault(); });
  });
});
