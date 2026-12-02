/* ─── Process: continuous line drawing ────────────────────────────────────────
   One SVG path draws a house as the visitor scrolls. The five .sketch__break
   circles mark where each phase's part of the line ends, so a new drawing can
   replace the path without code changes.
   - Desktop: the line follows the phase cards as they pass; hovering a phase
     name highlights its part of the line and opens its card.
   - Phones: the drawing sits above the cards and draws as it scrolls past;
     each card opens as it scrolls into view, or on tap.
   - Reduced motion or no JS: finished drawing, every card open. */

(function () {
  'use strict';

  var root = document.querySelector('.phases');
  var sketch = root && root.querySelector('.sketch');
  var line = sketch && sketch.querySelector('.sketch__line');
  if (!line || !line.getTotalLength) return;

  var cards = Array.prototype.slice.call(root.querySelectorAll('.phase'));
  var labels = Array.prototype.slice.call(root.querySelectorAll('.sketch__labels a'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 901px)');
  var total = line.getTotalLength();
  var ticking = false;

  // Length along the path at each break point (nearest sample to the marker)
  function breakLengths() {
    var marks = Array.prototype.slice.call(sketch.querySelectorAll('.sketch__break'));
    var step = 1, out = [], from = 0;
    marks.forEach(function (m) {
      var x = +m.getAttribute('cx'), y = +m.getAttribute('cy');
      var best = from, bestD = Infinity;
      for (var l = from; l <= total; l += step) {
        var p = line.getPointAtLength(l);
        var d = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y);
        if (d < bestD) { bestD = d; best = l; }
        if (bestD < 0.25 && d > 64) break; // found it and moved on
      }
      out.push(best);
      from = best;
    });
    out[out.length - 1] = total;
    return out;
  }

  var ends = breakLengths();
  function segStart(i) { return i === 0 ? 0 : ends[i - 1]; }

  // Highlight copy of the line
  var hl = line.cloneNode(false);
  hl.setAttribute('class', 'sketch__hl');
  line.parentNode.insertBefore(hl, line.nextSibling);

  function highlight(i) {
    if (i < 0) { sketch.classList.remove('is-highlighting'); return; }
    var s = segStart(i), e = ends[i];
    hl.style.strokeDasharray = '0 ' + s + ' ' + (e - s) + ' ' + total;
    sketch.classList.add('is-highlighting');
  }

  function setOpen(card, open) {
    card.classList.toggle('is-open', open);
    var b = card.querySelector('.phase__toggle');
    if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function setActive(i) {
    cards.forEach(function (c, k) { c.classList.toggle('is-active', k === i); });
    labels.forEach(function (a, k) { a.classList.toggle('is-active', k === i); });
  }

  // How much of the line to show, from scroll position
  function drawnLength() {
    var vh = window.innerHeight;
    if (!wide.matches) {
      // Drawing sits above the cards: finish it as it scrolls up the screen
      var r = sketch.getBoundingClientRect();
      var t = (vh * 0.9 - r.top) / (r.height + vh * 0.3);
      return Math.max(0, Math.min(1, t)) * total;
    }
    var anchor = vh * 0.55;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i].getBoundingClientRect();
      if (anchor < c.top) return segStart(i);
      if (anchor <= c.bottom) {
        var f = (anchor - c.top) / Math.max(1, c.height);
        return segStart(i) + f * (ends[i] - segStart(i));
      }
    }
    return total;
  }

  function render() {
    ticking = false;
    var len = drawnLength();
    line.style.strokeDashoffset = String(total - len);
    var idx = -1;
    for (var i = 0; i < ends.length; i++) { if (len > segStart(i) + 0.5) idx = i; }
    setActive(idx);
  }

  function request() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(render); }
  }

  var io = null;

  function enable() {
    document.documentElement.classList.add('js-phases');
    line.style.strokeDasharray = total + ' ' + total;
    // Cards start closed and open as they come into view (or on tap/hover)
    cards.forEach(function (c) { setOpen(c, false); });
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) setOpen(en.target, true); });
      }, { rootMargin: '0px 0px -35% 0px' });
      cards.forEach(function (c) { io.observe(c); });
    } else {
      cards.forEach(function (c) { setOpen(c, true); });
    }
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    render();
  }

  function disable() {
    document.documentElement.classList.remove('js-phases');
    line.style.strokeDasharray = '';
    line.style.strokeDashoffset = '';
    if (io) { io.disconnect(); io = null; }
    cards.forEach(function (c) { setOpen(c, true); });
    setActive(-1);
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', request);
  }

  // Tap / click a card header to open or close it
  cards.forEach(function (card, i) {
    var b = card.querySelector('.phase__toggle');
    b.addEventListener('click', function () { setOpen(card, !card.classList.contains('is-open')); });
    b.addEventListener('mouseenter', function () { highlight(i); });
    b.addEventListener('mouseleave', function () { highlight(-1); });
    b.addEventListener('focus', function () { highlight(i); });
    b.addEventListener('blur', function () { highlight(-1); });
  });

  // Hover a phase name by the drawing: highlight its part and open its card
  labels.forEach(function (a, i) {
    function on() { highlight(i); if (cards[i]) setOpen(cards[i], true); }
    a.addEventListener('mouseenter', on);
    a.addEventListener('focus', on);
    a.addEventListener('mouseleave', function () { highlight(-1); });
    a.addEventListener('blur', function () { highlight(-1); });
    a.addEventListener('click', function () { if (cards[i]) setOpen(cards[i], true); });
  });

  function start() { if (reduce.matches) disable(); else enable(); }
  if (reduce.addEventListener) reduce.addEventListener('change', start);
  start();
})();
