/* ─── Homepage hero mark ──────────────────────────────────────────────────────
   The header logo (the V10 symbol) stands in as the "M" of the hero lockup.
   At the top of the page it is moved and scaled into the hero's M slot; as the
   page scrolls, STU·P slide up under the fixed header while the symbol eases
   back to its normal header position, fading from charcoal to white.
   Without JS, or with reduced motion, the hero shows the full static lockup. */

(function () {
  'use strict';

  var hero = document.querySelector('.hero-mark');
  var slot = document.querySelector('.hero-mark__slot');
  var logo = document.querySelector('.site-nav__logo-image');
  if (!hero || !slot || !logo) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var CHARCOAL = 27 / 255; // #1B1B1B as an invert() amount
  var home = null;         // header logo rect with no transform, page-scroll independent
  var travel = 1;          // scroll distance over which the symbol returns home
  var ticking = false;

  function measure() {
    logo.style.transform = 'none';
    var h = logo.getBoundingClientRect();
    home = { left: h.left, top: h.top, width: h.width };
    var s = slot.getBoundingClientRect();
    // Slot top at scrollY = 0, so the symbol lands home exactly as the slot would reach it.
    travel = Math.max(1, s.top + window.scrollY - home.top);
  }

  function render() {
    ticking = false;
    var s = slot.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, window.scrollY / travel));
    var e = p * p * (3 - 2 * p); // smoothstep

    var x = s.left + (home.left - s.left) * e;
    var y = s.top + (home.top - s.top) * e;
    var w = s.width + (home.width - s.width) * e;

    logo.style.transform =
      'translate(' + (x - home.left) + 'px,' + (y - home.top) + 'px) scale(' + (w / home.width) + ')';
    logo.style.filter = 'brightness(0) invert(' + (CHARCOAL + (1 - CHARCOAL) * e) + ')';
  }

  function request() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(render);
    }
  }

  function enable() {
    logo.style.transformOrigin = '0 0';
    logo.style.willChange = 'transform';
    hero.classList.add('is-linked');
    measure();
    render();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', onResize);
  }

  function disable() {
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', onResize);
    hero.classList.remove('is-linked');
    logo.style.transform = '';
    logo.style.filter = '';
    logo.style.willChange = '';
  }

  function onResize() {
    measure();
    render();
  }

  function start() {
    if (reduce.matches) disable(); else enable();
  }

  if (reduce.addEventListener) reduce.addEventListener('change', start);

  // Measure after fonts and layout settle so the slot position is final.
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
