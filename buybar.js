/* Flutter Kits - the purchase bar that follows you down the demos.
   Kept in its own file on purpose: the three demos never depend on it, so a
   failure here cannot take the page down. */
(function () {
  'use strict';

  var bar = document.getElementById('buyBar');
  if (!bar || !('IntersectionObserver' in window)) return;

  var hero = document.querySelector('.hero');
  var shop = document.getElementById('shop');
  var pastHero = false;
  var atShop = false;

  function sync() {
    var show = pastHero && !atShop;
    if (show && bar.hidden) {
      bar.hidden = false;
      document.body.classList.add('buybar-on');
    } else if (!show && !bar.hidden) {
      bar.hidden = true;
      document.body.classList.remove('buybar-on');
    }
  }

  if (hero) {
    new IntersectionObserver(function (entries) {
      pastHero = !entries[0].isIntersecting;
      sync();
    }, { rootMargin: '0px 0px -20% 0px' }).observe(hero);
  }
  if (shop) {
    new IntersectionObserver(function (entries) {
      atShop = entries[0].isIntersecting;
      sync();
    }, { threshold: 0.08 }).observe(shop);
  }
  window.addEventListener('resize', sync);
})();
