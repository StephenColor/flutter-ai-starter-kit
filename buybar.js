/* Flutter Kits - the purchase bar that follows you down the demos.
   Kept in its own file on purpose: the three demos never depend on it, so a
   failure here cannot take the page down. */
(function () {
  'use strict';

  var bar = document.getElementById('buyBar');
  if (!bar) return;

  var hero = document.querySelector('.hero');
  var shop = document.getElementById('shop');
  var shown = false;

  // 90px is the sticky top bar plus the section's scroll-margin: the reader has
  // reached the first demo once the hero's bottom edge is above it.
  function pastHero() {
    if (hero) return hero.getBoundingClientRect().bottom < 90;
    return window.pageYOffset > 320;
  }

  function atShop() {
    if (!shop) return false;
    var r = shop.getBoundingClientRect();
    return r.top < window.innerHeight * 0.9 && r.bottom > window.innerHeight * 0.1;
  }

  function apply() {
    var show = pastHero() && !atShop();
    if (show === shown) return;
    shown = show;
    bar.hidden = !show;
    if (show) { document.body.classList.add('buybar-on'); }
    else { document.body.classList.remove('buybar-on'); }
  }

  var queued = false;
  function onScroll() {
    if (queued) return;
    queued = true;
    (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(function () {
      queued = false;
      apply();
    });
  }

  // Scroll events are dispatched at the scrolling element and do not bubble, so
  // listen in the capture phase at the document, the scrolling element and the
  // window - one of the three always sees a scroll.
  document.addEventListener('scroll', onScroll, { passive: true, capture: true });
  if (document.scrollingElement) {
    document.scrollingElement.addEventListener('scroll', onScroll, { passive: true, capture: true });
  }
  window.addEventListener('scroll', onScroll, { passive: true, capture: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', apply);
  apply();
})();
