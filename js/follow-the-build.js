/* ─── Follow the Build ────────────────────────────────────────────────────────
   Renders the dated photo feed on the Work page from data/follow-the-build.json
   (newest first). Shows the latest few; "Show earlier" reveals the rest.
   To add an entry, add one image to /photos/barker-journal/ and one object at
   the top of the JSON list. */

(function () {
  'use strict';

  var feed = document.querySelector('.journal__feed');
  if (!feed) return;
  var more = document.querySelector('.journal__more');
  var step = parseInt(feed.getAttribute('data-show'), 10) || 6;
  var entries = [];
  var shown = 0;

  function formatDate(iso) {
    var p = iso.split('-');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  }

  function item(e) {
    var li = document.createElement('li');
    li.className = 'journal__entry';
    var fig = document.createElement('figure');
    var img = document.createElement('img');
    img.src = e.image;
    img.alt = e.alt || '';
    img.loading = 'lazy';
    if (e.width) img.width = e.width;
    if (e.height) img.height = e.height;
    var t = document.createElement('time');
    t.dateTime = e.date;
    t.textContent = formatDate(e.date);
    var cap = document.createElement('figcaption');
    cap.textContent = e.caption || '';
    fig.appendChild(img);
    fig.appendChild(t);
    fig.appendChild(cap);
    li.appendChild(fig);
    return li;
  }

  function showMore() {
    var next = entries.slice(shown, shown + step);
    var first = null;
    next.forEach(function (e) {
      var li = item(e);
      if (!first) first = li;
      feed.appendChild(li);
    });
    shown += next.length;
    if (more) more.hidden = shown >= entries.length;
    return first;
  }

  fetch(feed.getAttribute('data-src'))
    .then(function (r) { return r.json(); })
    .then(function (data) {
      entries = (data.entries || []).slice().sort(function (a, b) {
        return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
      });
      showMore();
      if (more) {
        more.addEventListener('click', function () {
          var first = showMore();
          if (first) {
            var img = first.querySelector('img');
            if (img) img.setAttribute('tabindex', '-1');
            first.setAttribute('tabindex', '-1');
            first.focus({ preventScroll: true });
          }
        });
      }
    })
    .catch(function () {
      feed.insertAdjacentHTML('afterend', '<p class="journal__fallback">Build photos are not available right now.</p>');
    });
})();
