/* ─── Homepage hero mark ──────────────────────────────────────────────────────
   The header logo (the V10 symbol) stands in as the "M" of the hero lockup.
   It sits exactly in the M slot, at the same size and in the same charcoal as
   the letters, and rolls up with the page. When it reaches the header's
   centre line it stops and stays docked in the header while STU·P carry on
   up under the header.
   Without JS, or with reduced motion, the hero shows the full static lockup. */

(function () {
  'use strict';

  var hero = document.querySelector('.hero-mark');
  var slot = document.querySelector('.hero-mark__slot');
  var logo = document.querySelector('.site-nav__logo-image');
  if (!hero || !slot || !logo) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var CHARCOAL = 'brightness(0) invert(' + (27 / 255) + ')'; // #1B1B1B, matches the letters
  var home = null;         // header logo rect with no transform
  var ticking = false;

  function measure() {
    logo.style.transform = 'none';
    var h = logo.getBoundingClientRect();
    home = { left: h.left, top: h.top, width: h.width, mid: h.top + h.height / 2 };
  }

  function render() {
    ticking = false;
    var s = slot.getBoundingClientRect();
    // Follow the M slot exactly; once its centre reaches the header's centre line, stay there.
    var top = Math.max(s.top, home.mid - s.height / 2);
    logo.style.transform =
      'translate(' + (s.left - home.left) + 'px,' + (top - home.top) + 'px) scale(' + (s.width / home.width) + ')';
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
    logo.style.filter = CHARCOAL;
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
