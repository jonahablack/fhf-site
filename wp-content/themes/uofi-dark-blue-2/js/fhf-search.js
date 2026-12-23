/*
 * Site search for the static Human Flourishing site.
 * The site has no server, so this page reads the site's own pages in the
 * browser: it starts at the homepage, follows links within the site, and
 * searches the main text of every page it finds. Pages added later are
 * found automatically as long as something on the site links to them.
 */
(function () {
  'use strict';

  var MAX_PAGES = 150;
  var PARALLEL = 6;
  var CACHE_KEY = 'fhf-search-index-v2';

  var script = document.currentScript;
  // Script lives at <root>/wp-content/themes/uofi-dark-blue-2/js/fhf-search.js
  var ROOT = new URL('../../../../', script.src).href;
  var SKIP = /\/(wp-content|wp-includes|vendor|search|home)\//;

  var form = document.getElementById('site-search-form');
  var input = document.getElementById('site-search-input');
  var status = document.getElementById('site-search-status');
  var list = document.getElementById('site-search-results');

  function fold(str) {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  // Fold text while remembering where each folded character came from,
  // so matches can be highlighted in the original text.
  function foldWithMap(str) {
    var out = '', map = [];
    for (var i = 0; i < str.length; i++) {
      var f = fold(str[i]);
      for (var j = 0; j < f.length; j++) { out += f[j]; map.push(i); }
    }
    return { text: out, map: map };
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function normalizeUrl(href, base) {
    var u;
    try { u = new URL(href, base); } catch (e) { return null; }
    if (u.origin !== location.origin) return null;
    u.hash = ''; u.search = '';
    var s = u.href;
    if (s.indexOf(ROOT) !== 0) return null;
    if (/index\.html$/.test(s)) s = s.replace(/index\.html$/, '');
    if (!/\/$/.test(s)) return null;           // only page folders
    if (SKIP.test('/' + s.slice(ROOT.length))) return null;
    return s;
  }

  function extract(html, url) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var title = (doc.title || '').split(' | ')[0].trim();
    if (url === ROOT) title = 'Home';
    // Semester pages are all Lecture Series schedules; say so in results.
    if (/^(Spring|Summer|Fall|Winter) \d{4}$/.test(title)) title = 'Lecture Series – ' + title;
    var main = doc.querySelector('#primary') || doc.body;
    main.querySelectorAll('script,style,noscript,form').forEach(function (e) { e.remove(); });
    main.querySelectorAll('p,li,h1,h2,h3,h4,h5,h6,div,td,th,br,figcaption,dt,dd').forEach(function (e) {
      e.append(' ');
    });
    var text = (main.textContent || '').replace(/\s+/g, ' ').trim();
    var links = [];
    doc.querySelectorAll('a[href]').forEach(function (a) {
      var n = normalizeUrl(a.getAttribute('href'), url);
      if (n) links.push(n);
    });
    return { url: url, title: title, text: text, links: links };
  }

  function buildIndex() {
    try {
      var cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) return Promise.resolve(JSON.parse(cached));
    } catch (e) { /* storage unavailable */ }

    var seen = {}, queue = [ROOT], pages = [], active = 0;
    seen[ROOT] = true;

    return new Promise(function (resolve) {
      function next() {
        while (active < PARALLEL && queue.length && pages.length + active < MAX_PAGES) {
          (function (url) {
            active++;
            fetch(url).then(function (r) {
              if (!r.ok || !/html/.test(r.headers.get('content-type') || 'text/html')) return null;
              return r.text();
            }).then(function (html) {
              if (!html) return;
              var p = extract(html, url);
              pages.push({ url: p.url, title: p.title, text: p.text });
              p.links.forEach(function (l) {
                if (!seen[l]) { seen[l] = true; queue.push(l); }
              });
            }).catch(function () { /* skip unreachable pages */ })
              .then(function () { active--; next(); });
          })(queue.shift());
        }
        if (active === 0) {
          try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(pages)); } catch (e) {}
          resolve(pages);
        }
      }
      next();
    });
  }

  function search(pages, query) {
    var terms = fold(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    var results = [];
    pages.forEach(function (p) {
      var ft = fold(p.title), fx = fold(p.text), score = 0;
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i];
        var inTitle = ft.indexOf(t) !== -1;
        var count = fx.split(t).length - 1;
        if (!inTitle && !count) return;          // every word must appear
        score += (inTitle ? 20 : 0) + Math.min(count, 20);
      }
      if (fx.indexOf(fold(query.trim())) !== -1) score += 15;  // exact phrase
      results.push({ page: p, score: score, terms: terms });
    });
    results.sort(function (a, b) { return b.score - a.score; });
    return results;
  }

  function highlight(str, terms) {
    var f = foldWithMap(str), marks = [];
    terms.forEach(function (t) {
      var i = 0;
      while ((i = f.text.indexOf(t, i)) !== -1) {
        marks.push([f.map[i], f.map[i + t.length - 1] + 1]);
        i += t.length;
      }
    });
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', pos = 0;
    marks.forEach(function (m) {
      if (m[0] < pos) return;
      out += escapeHtml(str.slice(pos, m[0])) + '<mark>' + escapeHtml(str.slice(m[0], m[1])) + '</mark>';
      pos = m[1];
    });
    return out + escapeHtml(str.slice(pos));
  }

  function snippet(text, terms) {
    var f = foldWithMap(text), at = -1;
    for (var i = 0; i < terms.length && at === -1; i++) at = f.text.indexOf(terms[i]);
    if (at === -1) return text.slice(0, 220) + (text.length > 220 ? '…' : '');
    var o = f.map[at];
    var start = Math.max(0, o - 90), end = Math.min(text.length, o + 160);
    if (start > 0) { var sp = text.indexOf(' ', start); if (sp !== -1 && sp < o) start = sp + 1; }
    if (end < text.length) { var ep = text.lastIndexOf(' ', end); if (ep > o) end = ep; }
    return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
  }

  function render(results, query) {
    list.innerHTML = '';
    if (!results.length) {
      status.textContent = 'No results for “' + query + '”. Try a different or shorter word.';
      return;
    }
    status.textContent = results.length + (results.length === 1 ? ' page matches' : ' pages match') +
      ' “' + query + '”.';
    results.forEach(function (r) {
      var li = document.createElement('div');
      li.className = 'site-search-result';
      li.innerHTML = '<a href="' + escapeHtml(r.page.url) + '">' + highlight(r.page.title, r.terms) + '</a>' +
        '<p>' + highlight(snippet(r.page.text, r.terms), r.terms) + '</p>';
      list.appendChild(li);
    });
  }

  function run(query) {
    query = (query || '').trim();
    input.value = query;
    document.querySelectorAll('ilw-header input[name="s"]').forEach(function (i) { i.value = query; });
    if (!query) { status.textContent = 'Type a word or phrase to search the site.'; list.innerHTML = ''; return; }
    status.textContent = 'Searching…';
    buildIndex().then(function (pages) { render(search(pages, query), query); });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value;
    history.replaceState(null, '', '?s=' + encodeURIComponent(q.trim()));
    run(q);
  });

  run(new URLSearchParams(location.search).get('s'));
  if (!input.value) input.focus();
})();
