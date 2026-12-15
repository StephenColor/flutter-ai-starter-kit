/* Flutter Kits - the purchase bar that follows you down the demos.
   Kept in its own file on purpose: the three demos never depend on it, so a
   failure here cannot take the page down. */
(function () {
  'use strict';

  var bar = document.getElementById('buyBar');
  if (!bar) return;

  var hero = document.querySelector('.hero');
  var shop = document.getElementById('shop');
  var atShop = false;
  var shown = false;
  var queued = false;

  function apply(show) {
    if (show === shown) return;
    shown = show;
    bar.hidden = !show;
    document.body.classList.toggle('buybar-on', show);
  }

  function update() {
    // "past the hero" is a scroll position, not an intersection: the hero is
    // tall, and a finger that has started the first demo has left it behind.
    var past = hero ? hero.getBoundingClientRect().bottom <= 8 : window.pageYOffset > 320;
    apply(past && !atShop);
  }

  function onScroll() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(function () {
      queued = false;
      update();
    });
  }

  if (shop && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      atShop = entries[0].isIntersecting;
      update();
    }, { threshold: 0.05 }).observe(shop);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
