/* Interactive first page. Builds: login beside a 3D book, animated numbers, feature tiles, chapter preview dialog.
   Only touches the home page; the login and everything else keep working as before. */
(function () {
  var T = {
    chip1: ['\uD83C\uDFAC 30 \u0641\u064A\u062F\u064A\u0648 \u062A\u0648\u0636\u064A\u062D\u064A', '\uD83C\uDFAC 30 demo videos'],
    chip2: ['\uD83D\uDCDD 49 \u0633\u0624\u0627\u0644 \u0627\u062E\u062A\u0628\u0627\u0631', '\uD83D\uDCDD 49 test questions'],
    chip3: ['\uD83D\uDCCA \u062A\u062A\u0628\u0651\u0639 \u062A\u0642\u062F\u0645\u0643', '\uD83D\uDCCA Track your progress'],
    hint: ['\u062D\u0631\u0651\u0643 \u0627\u0644\u0645\u0627\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0643\u062A\u0627\u0628', 'Move your mouse over the book'],
    n1: ['\u0641\u0635\u0648\u0644', 'Chapters'], n2: ['\u0641\u064A\u062F\u064A\u0648 \u062A\u0648\u0636\u064A\u062D\u064A', 'Demo videos'],
    n3: ['\u0633\u0624\u0627\u0644 \u0627\u062E\u062A\u0628\u0627\u0631', 'Test questions'], n4: ['\u0635\u0641\u062D\u0629 \u0645\u0646 \u0627\u0644\u0643\u062A\u0627\u0628', 'Book pages'],
    t1: ['\u0642\u0631\u0627\u0621\u0629 \u0645\u0631\u064A\u062D\u0629', 'Comfortable reading', '\u0646\u0635 \u0645\u0646\u0638\u0651\u0645 \u0628\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0641\u0647\u0631\u0633 \u062C\u0627\u0646\u0628\u064A \u0648\u0635\u0648\u0631 \u062A\u062A\u0643\u0628\u0651\u0631 \u0628\u0636\u063A\u0637\u0629.', '\u0623\u062F\u0648\u0627\u062A \u0644\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u062E\u0637 \u0648\u0634\u0631\u064A\u0637 \u064A\u0648\u0636\u0651\u062D \u0643\u0645 \u0642\u0631\u0623\u062A \u0645\u0646 \u0627\u0644\u0641\u0635\u0644\u060C \u0648\u0643\u0644 \u0635\u0648\u0631\u0629 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627 \u0645\u062B\u0644 \u0627\u0644\u0643\u062A\u0627\u0628.'],
    t2: ['\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u062A\u0648\u0636\u064A\u062D\u064A\u0629', 'Demonstration videos', '30 \u0641\u064A\u062F\u064A\u0648 \u0644\u0644\u062A\u0642\u0646\u064A\u0627\u062A \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629.', '\u0643\u0644 \u0641\u064A\u062F\u064A\u0648 \u0645\u0631\u0628\u0648\u0637 \u0628\u0631\u0642\u0645 \u0635\u0641\u062D\u0629 \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u062A\u064A \u064A\u0634\u0631\u062D\u0647\u0627.'],
    t3: ['\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u0641\u0635\u0648\u0644', 'Chapter tests', '\u0627\u062E\u062A\u0628\u0627\u0631 \u0641\u064A \u0646\u0647\u0627\u064A\u0629 \u0643\u0644 \u0641\u0635\u0644.', '\u0644\u0627\u0632\u0645 \u062A\u062C\u062A\u0627\u0632\u0647 \u0628\u0640 60\u066A \u0644\u064A\u0641\u062A\u062D \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062A\u0627\u0644\u064A\u060C \u0648\u062A\u0634\u0648\u0641 \u0625\u062C\u0627\u0628\u0627\u062A\u0643 \u0628\u0639\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645.'],
    t4: ['\u0644\u0648\u062D\u0629 \u062F\u0631\u0627\u0633\u062A\u0643', 'Your dashboard', '\u062A\u0642\u062F\u0645\u0643 \u0648\u0648\u0642\u062A \u062F\u0631\u0627\u0633\u062A\u0643 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F.', '\u062A\u0633\u062C\u0651\u0644 \u0648\u0642\u062A \u0627\u0644\u062F\u0631\u0627\u0633\u0629 \u0648\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0648\u0646\u0633\u0628\u0629 \u0625\u0646\u062C\u0627\u0632 \u0627\u0644\u0643\u062A\u0627\u0628.'],
    pv_login: ['\u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644\u0643 \u0644\u0641\u062A\u062D \u0627\u0644\u0641\u0635\u0644', 'Sign in to open the chapter'],
    pv_close: ['\u0625\u063A\u0644\u0627\u0642', 'Close'], pv_pages: ['\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0643\u062A\u0627\u0628', 'Book pages'],
    pv_videos: ['\u0641\u064A\u062F\u064A\u0648', 'videos'], pv_topics: ['\u0645\u0627 \u0633\u062A\u062F\u0631\u0633\u0647 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645', 'What you will study'],
    hint_card: ['\u0627\u0636\u063A\u0637 \u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0641\u0635\u0644', 'Click to preview']
  };
  function L() { return (window.getUiLang && window.getUiLang() === 'en') ? 1 : 0; }
  function tx(k) { return T[k][L()]; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function count(node) {
    var to = parseInt(node.getAttribute('data-to'), 10), t0 = null, dur = 1200;
    if (reduce) { node.textContent = to; return; }
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      node.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function build() {
    var home = document.getElementById('home');
    if (!home || document.getElementById('homeTop')) return;
    var gold = home.querySelector('.card.gold'); if (!gold) return;

    /* 1) login + 3D book side by side */
    var top = el('div'); top.id = 'homeTop';
    var stage = el('div', 'stage'); stage.setAttribute('data-nt', '1');
    var book = el('div', 'book');
    var img = el('img'); img.alt = 'Therapeutic Exercises book cover'; img.src = (window.IMG && IMG.cover) || 'assets/img/cover_cover.jpg';
    book.appendChild(img); book.appendChild(el('div', 'shine'));
    stage.appendChild(book);
    ['chip1', 'chip2', 'chip3'].forEach(function (k) { var c = el('div', 'chipF'); c.setAttribute('data-k', k); stage.appendChild(c); });
    var hint = el('div', 'stageHint'); hint.setAttribute('data-k', 'hint'); stage.appendChild(hint);
    home.insertBefore(top, home.firstChild);
    top.appendChild(gold); top.appendChild(stage);

    stage.addEventListener('pointermove', function (e) {
      if (reduce || e.pointerType === 'touch') return;
      var r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      book.style.transform = 'rotateY(' + ((x - .5) * 26).toFixed(1) + 'deg) rotateX(' + ((.5 - y) * 18).toFixed(1) + 'deg)';
      book.style.setProperty('--mx', (x * 100) + '%'); book.style.setProperty('--my', (y * 100) + '%');
    });
    stage.addEventListener('pointerleave', function () { book.style.transform = ''; });

    /* 2) animated numbers */
    var stats = el('div'); stats.id = 'homeStats'; stats.setAttribute('data-nt', '1');
    [['5', 'n1'], ['30', 'n2'], ['49', 'n3'], ['142', 'n4']].forEach(function (a) {
      var n = el('div', 'num', '<b data-to="' + a[0] + '">0</b><span data-k="' + a[1] + '"></span>'); stats.appendChild(n);
    });
    top.parentNode.insertBefore(stats, top.nextSibling);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (x) { if (x.isIntersecting) { stats.querySelectorAll('b').forEach(count); io.disconnect(); } });
      }, { threshold: .4 });
      io.observe(stats);
    } else stats.querySelectorAll('b').forEach(function (b) { b.textContent = b.getAttribute('data-to'); });

    /* 3) feature tiles */
    var tiles = el('div'); tiles.id = 'homeTiles'; tiles.setAttribute('data-nt', '1');
    [['\uD83D\uDCD6', 't1'], ['\uD83C\uDFAC', 't2'], ['\uD83D\uDCDD', 't3'], ['\uD83D\uDCCA', 't4']].forEach(function (a) {
      var b = el('button', 'tile'); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('data-tile', a[1]);
      b.innerHTML = '<span class="ti">' + a[0] + '</span><h3></h3><p></p><div class="more"></div>';
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') === 'true';
        tiles.querySelectorAll('.tile').forEach(function (o) { o.setAttribute('aria-expanded', 'false'); });
        b.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
      tiles.appendChild(b);
    });
    stats.parentNode.insertBefore(tiles, stats.nextSibling);

    /* 4) chapter preview dialog */
    var dlg = el('div'); dlg.id = 'chPrev'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('data-nt', '1');
    document.body.appendChild(dlg);
    var last = null;
    function close() { dlg.style.display = 'none'; if (last && last.focus) last.focus(); }
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dlg.style.display === 'flex') close(); });
    function open(i, card) {
      var m = window.CHAPTER_META && CHAPTER_META[i]; if (!m) return;
      last = card;
      var tr = window.trText || function (s) { return s; };
      var cover = (window.IMG && window.CHAPTER_COVER && IMG[CHAPTER_COVER[m.id]]) || '';
      var vids = (window.CHAPTER_VIDEOS && CHAPTER_VIDEOS[m.id]) ? CHAPTER_VIDEOS[m.id].length : 0;
      var tag = m.appendix ? (L() ? 'Appendix' : '\u0645\u0644\u062D\u0642') : (L() ? 'Chapter ' + m.no : '\u0627\u0644\u0641\u0635\u0644 ' + m.no);
      dlg.innerHTML = '<div class="box"><div class="pic" style="background-image:url(' + cover + ')"><span class="tag">' + tag + '</span>' +
        '<button type="button" class="x" aria-label="' + tx('pv_close') + '">\u2715</button></div><div class="in"><h3>' + tr(m.title) + '</h3>' +
        '<div class="meta">' + tx('pv_pages') + ' ' + m.pages + (vids ? ' \u00B7 \uD83C\uDFAC ' + vids + ' ' + tx('pv_videos') : '') + '</div>' +
        '<h4 style="margin:0 0 6px">' + tx('pv_topics') + '</h4><ul>' + (m.topics || []).map(function (t) { return '<li>' + tr(t) + '</li>'; }).join('') + '</ul>' +
        '<div class="acts"><button type="button" class="go">' + tx('pv_login') + '</button></div></div></div>';
      dlg.style.display = 'flex';
      dlg.querySelector('.x').onclick = close;
      dlg.querySelector('.go').onclick = function () {
        close(); var c = document.getElementById('code'); window.scrollTo({ top: 0, behavior: 'smooth' }); if (c) setTimeout(function () { c.focus(); }, 350);
      };
      dlg.querySelector('.go').focus();
    }
    var toc = document.getElementById('toc');
    if (toc) {
      toc.addEventListener('click', function (e) {
        var c = e.target.closest('.chapCard'); if (!c) return;
        open(Array.prototype.indexOf.call(toc.children, c), c);
      });
      toc.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var c = e.target.closest('.chapCard'); if (!c) return; e.preventDefault(); open(Array.prototype.indexOf.call(toc.children, c), c);
      });
    }
    window.refreshHome();
  }

  window.refreshHome = function () {
    var home = document.getElementById('home'); if (!home) return;
    home.querySelectorAll('[data-k]').forEach(function (n) { var v = tx(n.getAttribute('data-k')); if (n.textContent !== v) n.textContent = v; });
    home.querySelectorAll('.tile').forEach(function (b) {
      var k = b.getAttribute('data-tile'), d = T[k];
      b.querySelector('h3').textContent = d[L()];
      b.querySelector('p').textContent = L() ? EN[k][0] : d[2];
      b.querySelector('.more').textContent = L() ? EN[k][1] : d[3];
    });
    var toc = document.getElementById('toc');
    if (toc) Array.prototype.forEach.call(toc.children, function (c) {
      c.setAttribute('tabindex', '0'); c.setAttribute('role', 'button'); c.setAttribute('data-hint', tx('hint_card'));
    });
  };
  /* English text for the tiles */
  var EN = {
    t1: ['Organised text with headings, a side outline and zoomable images.', 'Text-size controls and a progress bar show how much you have read, and every picture sits where it is in the book.'],
    t2: ['30 videos that show each technique step by step.', 'Every video is tied to the book page that explains it.'],
    t3: ['A test at the end of every chapter.', 'Pass with 60% to open the next chapter, and review your answers after you submit.'],
    t4: ['Your progress and study time in one place.', 'It records study time, test results and how much of the book you have finished.']
  };

  function start() { build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 0); }); else setTimeout(start, 0);
})();
