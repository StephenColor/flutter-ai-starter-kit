/* Flutter Kits - the purchase bar that follows you down the demos.
   Kept in its own file on purpose: the three demos never depend on it, so a
   failure here cannot take the page down. */
(function () {
  'use strict';

  var bar = document.getElementById('buyBar');
  if (!bar) return;

  var sentinel = document.getElementById('bbSentinel');
  var shop = document.getElementById('shop');
  var pastHero = false;
  var atShop = false;
  var shown = false;

  function apply() {
    var show = pastHero && !atShop;
    if (show === shown) return;
    shown = show;
    bar.hidden = !show;
    if (show) { document.body.classList.add('buybar-on'); }
    else { document.body.classList.remove('buybar-on'); }
  }

  // A 1px sentinel sits between the hero and the demos. When it has scrolled
  // above the viewport, the reader is inside the demos and the bar earns its
  // place at the bottom of the screen.
  if (sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      apply();
    }, { threshold: 0 }).observe(sentinel);
  }

  if (shop && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      atShop = entries[0].isIntersecting;
      apply();
    }, { threshold: 0.04 }).observe(shop);
  }

  apply();
})();
