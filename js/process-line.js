/* ─── Process: continuous line drawing ────────────────────────────────────────
   One SVG path (never crossing itself) draws the ground, a tree and the house
   forms as the visitor scrolls. Six .sketch__break circles mark where each
   phase's part of the line ends, so a new drawing can replace the path
   without code changes.
   - The stroke follows scroll position continuously and is eased toward its
     target every frame, so it never jumps, at any scroll speed.
   - Desktop: the drawing stays beside the phases; hovering a phase name
     highlights its part of the line.
   - Phones: the drawing sits above the phases and draws as it scrolls past.
   - Reduced motion or no JS: the finished drawing. */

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

  // Length along the path at each break point (nearest sample to the marker)
  function breakLengths() {
    var marks = Array.prototype.slice.call(sketch.querySelectorAll('.sketch__break'));
    var out = [], from = 0;
    marks.forEach(function (m) {
      var x = +m.getAttribute('cx'), y = +m.getAttribute('cy');
      var best = from, bestD = Infinity;
      for (var l = from; l <= total; l += 1) {
        var p = line.getPointAtLength(l);
        var d = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y);
        if (d < bestD) { bestD = d; best = l; }
      }
      out.push(best);
      from = best;
    });
    out[out.length - 1] = total;
    return out;
  }

  var ends = breakLengths();
  function segStart(i) { return i === 0 ? 0 : ends[i - 1]; }

  // Highlight copy of the line, for hovering a phase name
  var hl = line.cloneNode(false);
  hl.setAttribute('class', 'sketch__hl');
  line.parentNode.insertBefore(hl, line.nextSibling);

  function highlight(i) {
    if (i < 0) { sketch.classList.remove('is-highlighting'); return; }
    var s = segStart(i), e = ends[i];
    hl.style.strokeDasharray = '0 ' + s + ' ' + (e - s) + ' ' + total;
    sketch.classList.add('is-highlighting');
  }

  function setActive(i) {
    cards.forEach(function (c, k) { c.classList.toggle('is-active', k === i); });
    labels.forEach(function (a, k) { a.classList.toggle('is-active', k === i); });
  }

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  // Where the stroke should be, from scroll position (continuous, no steps)
  function target() {
    var vh = window.innerHeight;
    if (!wide.matches) {
      var r = sketch.getBoundingClientRect();
      return clamp01((vh * 0.9 - r.top) / (r.height + vh * 0.3)) * total;
    }
    var anchor = vh * 0.55;
    var first = cards[0].getBoundingClientRect();
    if (anchor <= first.top) return 0;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i].getBoundingClientRect();
      var bottom = i < cards.length - 1 ? cards[i + 1].getBoundingClientRect().top : c.bottom;
      if (anchor < bottom) {
        var f = clamp01((anchor - c.top) / Math.max(1, bottom - c.top));
        return segStart(i) + f * (ends[i] - segStart(i));
      }
    }
    return total;
  }

  var current = 0, running = false, lastActive = -2;

  function frame() {
    var t = target();
    var diff = t - current;
    current += diff * 0.14;                 // ease toward the target
    if (Math.abs(diff) < 0.4) current = t;
    line.style.strokeDashoffset = String(total - current);

    var idx = -1;
    for (var i = 0; i < ends.length; i++) { if (current > segStart(i) + 0.5) idx = i; }
    if (idx !== lastActive) { setActive(idx); lastActive = idx; }

    if (current !== t) window.requestAnimationFrame(frame);
    else running = false;
  }

  function request() {
    if (!running) { running = true; window.requestAnimationFrame(frame); }
  }

  function enable() {
    document.documentElement.classList.add('js-phases');
    line.style.strokeDasharray = total + ' ' + total;
    current = target();                     // start where the page already is
    line.style.strokeDashoffset = String(total - current);
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    request();
  }

  function disable() {
    document.documentElement.classList.remove('js-phases');
    line.style.strokeDasharray = '';
    line.style.strokeDashoffset = '';
    setActive(-1);
    lastActive = -2;
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', request);
  }

  labels.forEach(function (a, i) {
    a.addEventListener('mouseenter', function () { highlight(i); });
    a.addEventListener('focus', function () { highlight(i); });
    a.addEventListener('mouseleave', function () { highlight(-1); });
    a.addEventListener('blur', function () { highlight(-1); });
  });
  cards.forEach(function (c, i) {
    var h = c.querySelector('.phase__head');
    if (!h) return;
    h.addEventListener('mouseenter', function () { highlight(i); });
    h.addEventListener('mouseleave', function () { highlight(-1); });
  });

  function start() { if (reduce.matches) disable(); else enable(); }
  if (reduce.addEventListener) reduce.addEventListener('change', start);
  start();
})();
