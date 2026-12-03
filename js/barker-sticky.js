/* Work page: the 19 Barker description column sticks beside the standards
   list. If it is taller than the space under the header, its sticky top is
   set negative so it first scrolls until its bottom is in view, then holds.
   Phones (single column) leave it static via CSS. */
(function () {
  'use strict';
  var col = document.querySelector('.barker__intro');
  if (!col) return;
  var gap = 40, bottomGap = 32;

  function headerH() {
    var v = getComputedStyle(document.documentElement).getPropertyValue('--header-height');
    return parseFloat(v) || 0;
  }

  function update() {
    var room = window.innerHeight - headerH() - gap - bottomGap;
    var over = col.offsetHeight - room;
    col.style.top = over > 0 ? (headerH() + gap - over) + 'px' : '';
  }

  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  if (window.ResizeObserver) new ResizeObserver(update).observe(col);
  update();
})();
