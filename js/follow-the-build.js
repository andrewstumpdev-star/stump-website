/* ─── Follow the Build ────────────────────────────────────────────────────────
   Renders the Work page build journal from data/follow-the-build.json:
   chapters in build order, each with a title, one short line and its photos
   in order. New weekly photo picks go at the end of the current phase. */

(function () {
  'use strict';

  var root = document.querySelector('.journal__phases');
  if (!root) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function chapter(ph, i) {
    var sec = el('section', 'chapter' + (ph.current ? ' chapter--current' : ''));
    var head = el('div', 'chapter__head');
    head.appendChild(el('span', 'chapter__num', String(i + 1).padStart(2, '0')));
    var t = el('h3', 'chapter__title', ph.title);
    if (ph.current) t.appendChild(el('span', 'chapter__now', 'Now'));
    head.appendChild(t);
    if (ph.line) head.appendChild(el('p', 'chapter__line', ph.line));
    sec.appendChild(head);

    var list = el('ol', 'chapter__photos');
    (ph.photos || []).forEach(function (p) {
      var li = el('li');
      var fig = el('figure');
      var img = el('img');
      img.src = p.image;
      img.alt = p.alt || '';
      img.loading = 'lazy';
      if (p.width) img.width = p.width;
      if (p.height) img.height = p.height;
      fig.appendChild(img);
      if (p.caption) fig.appendChild(el('figcaption', '', p.caption));
      li.appendChild(fig);
      list.appendChild(li);
    });
    sec.appendChild(list);
    return sec;
  }

  fetch(root.getAttribute('data-src'))
    .then(function (r) { return r.json(); })
    .then(function (data) {
      (data.phases || []).forEach(function (ph, i) { root.appendChild(chapter(ph, i)); });
    })
    .catch(function () {
      root.appendChild(el('p', 'journal__fallback', 'Build photos are not available right now.'));
    });
})();
