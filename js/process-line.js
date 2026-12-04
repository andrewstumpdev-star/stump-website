/* ─── Process: continuous line drawing ────────────────────────────────────────
   The scroll-drawn line traces the Stump symbol as one continuous stroke:
   it starts at the bottom-left corner, runs clockwise (up the left side,
   across the top, down the right side, back along the base) and closes where
   it began. When it closes, the solid fill fades in so the drawing lands as
   the logo. The stroke is split into six equal segments, one per phase.
   - Progress (0 to 1) follows scroll position continuously and is eased
     toward its target every frame, so it never jumps, at any scroll speed.
   - Desktop: the drawing stays centred beside the phases; hovering a phase
     name highlights its part of the line.
   - Phones: a small symbol stays pinned in a slim band above the cards and
     draws per phase exactly as on desktop, filling when the line closes.
   - Narrow tablets: the drawing sits above the cards and draws as it
     scrolls past.
   - Reduced motion or no JS: the finished solid symbol. */

(function () {
  'use strict';

  var root = document.querySelector('.phases');
  var sketch = root && root.querySelector('.sketch');
  var lines = sketch ? Array.prototype.slice.call(sketch.querySelectorAll('.sketch__line')) : [];
  if (!lines.length || !lines[0].getTotalLength) return;

  var cards = Array.prototype.slice.call(root.querySelectorAll('.phase'));
  var labels = Array.prototype.slice.call(root.querySelectorAll('.sketch__labels a'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Desktop and phones: the phase cards drive the drawing. Narrow tablets
  // (769-900px) show it inline above the cards, drawn by its own progress.
  var cardDriven = window.matchMedia('(min-width: 901px), (max-width: 768px)');
  var n = cards.length || 6;
  var lens = lines.map(function (l) { return l.getTotalLength(); });

  // Highlight copies of each half, for hovering a phase name
  var hls = lines.map(function (l) {
    var c = l.cloneNode(false);
    c.setAttribute('class', 'sketch__hl');
    l.parentNode.appendChild(c);
    return c;
  });

  function highlight(i) {
    if (i < 0) { sketch.classList.remove('is-highlighting'); return; }
    hls.forEach(function (h, k) {
      var L = lens[k], s = L * i / n, e = L * (i + 1) / n;
      h.style.strokeDasharray = '0 ' + s + ' ' + (e - s) + ' ' + L;
    });
    sketch.classList.add('is-highlighting');
  }

  function setActive(i) {
    cards.forEach(function (c, k) { c.classList.toggle('is-active', k === i); });
    labels.forEach(function (a, k) { a.classList.toggle('is-active', k === i); });
  }

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  // Where the drawing should be (0 to 1), from scroll position, with no steps
  function target() {
    var vh = window.innerHeight;
    if (!cardDriven.matches) {
      var r = sketch.getBoundingClientRect();
      return clamp01((vh * 0.9 - r.top) / (r.height + vh * 0.3));
    }
    var anchor = vh * 0.55;
    if (anchor <= cards[0].getBoundingClientRect().top) return 0;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i].getBoundingClientRect();
      // The last phase completes when the list's end reaches the bottom of the
      // screen, so the fill lands while the drawing is still centred in view
      var bottom = i < cards.length - 1 ? cards[i + 1].getBoundingClientRect().top
                                        : Math.max(c.top + 120, c.bottom - (vh - anchor));
      if (anchor < bottom) {
        return (i + clamp01((anchor - c.top) / Math.max(1, bottom - c.top))) / n;
      }
    }
    return 1;
  }

  function paint(p) {
    lines.forEach(function (l, k) { l.style.strokeDashoffset = String(lens[k] * (1 - p)); });
    sketch.classList.toggle('is-complete', p >= 0.999);
  }

  var current = 0, running = false, lastActive = -2;

  function frame() {
    var t = target();
    var diff = t - current;
    current += diff * 0.14;                 // ease toward the target
    if (Math.abs(diff) < 0.0003) current = t;
    paint(current);

    var idx = current > 0.0005 ? Math.min(n - 1, Math.floor(current * n - 0.0005)) : -1;
    if (idx !== lastActive) { setActive(idx); lastActive = idx; }

    if (current !== t) window.requestAnimationFrame(frame);
    else running = false;
  }

  function request() {
    if (!running) { running = true; window.requestAnimationFrame(frame); }
  }

  function enable() {
    document.documentElement.classList.add('js-phases');
    lines.forEach(function (l, k) { l.style.strokeDasharray = lens[k] + ' ' + lens[k]; });
    current = target();                     // start where the page already is
    paint(current);
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    request();
  }

  function disable() {
    document.documentElement.classList.remove('js-phases');
    lines.forEach(function (l) { l.style.strokeDasharray = ''; l.style.strokeDashoffset = ''; });
    sketch.classList.add('is-complete');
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
