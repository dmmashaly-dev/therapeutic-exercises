/* Book reading view.
   renderReader(blocks) turns the chapter blocks from data.js into a readable page:
   an outline, sections, lists, definitions, figures with zoom, a progress bar and a text-size control. */
(function () {
  var FS_KEY = 'te_reader_fs';
  var observer = null, tocLinks = [], tocBox = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function byId(id) { return document.getElementById(id); }

  function build(blocks) {
    var html = [], toc = [], n = 0;
    var secOpen = false, listOpen = false, figOpen = false, reviewOpen = false;
    var words = 0, figs = 0;
    function closeList() { if (listOpen) { html.push('</ul>'); listOpen = false; } }
    function closeFig() { if (figOpen) { html.push('</div>'); figOpen = false; } }
    function closeFlow() { closeList(); closeFig(); }
    function openSec() { if (!secOpen) { html.push('<section class="rsec">'); secOpen = true; } }

    blocks.forEach(function (b) {
      var t = b.t;
      if (t === 'img') {
        closeList(); openSec();
        if (!figOpen) { html.push('<div class="figrow">'); figOpen = true; }
        figs++;
        html.push('<figure class="bookImg"><img loading="lazy" src="' + esc(b.x) + '" alt="' + esc(b.alt || 'Figure from the book') +
          '" role="button" tabindex="0" data-zoom="1"></figure>');
        return;
      }
      closeFig();
      if (t === 'page') {
        closeList(); openSec();
        if (b.n) html.push('<div class="pg" aria-hidden="true"><span>p. ' + esc(b.n) + '</span></div>');
        return;
      }
      if (t === 'h') {
        closeList();
        var lvl = b.l === 2 ? 2 : (b.l === 4 ? 4 : 3);
        if (lvl === 2) { if (secOpen) { html.push('</section>'); secOpen = false; } }
        openSec();
        var id = 'rh' + (++n);
        if (b.review && !reviewOpen) {
          html.push('<details class="rv"><summary id="' + id + '">Book review questions</summary>');
          reviewOpen = true;
          toc.push({ id: id, text: 'Book review questions', l: 2 });
          return;
        }
        html.push('<h' + lvl + ' id="' + id + '">' + esc(b.x) + '</h' + lvl + '>');
        if (lvl < 4 && b.x.length <= 70) toc.push({ id: id, text: b.x, l: lvl });
        return;
      }
      openSec();
      words += String(b.x || '').split(/\s+/).length;
      if (t === 'li') {
        if (!listOpen) { html.push('<ul class="rl">'); listOpen = true; }
        if (b.b) html.push('<li class="term"><b class="tb">' + esc(b.b) + '</b>' + esc(b.x) + '</li>');
        else html.push('<li>' + esc(b.x) + '</li>');
        return;
      }
      closeList();
      if (b.b) html.push('<p><b class="lead">' + esc(b.b) + '.</b> ' + esc(b.x) + '</p>');
      else html.push('<p>' + esc(b.x) + '</p>');
    });
    closeFlow();
    if (reviewOpen) html.push('</details>');
    if (secOpen) html.push('</section>');
    return { html: html.join(''), toc: toc, words: words, figs: figs };
  }

  function setFs(px) {
    px = Math.max(15, Math.min(23, px));
    var el = byId('chContent'); if (el) el.style.setProperty('--rfs', px + 'px');
    try { localStorage.setItem(FS_KEY, String(px)); } catch (e) {}
    return px;
  }
  function getFs() {
    var v = 17;
    try { v = parseInt(localStorage.getItem(FS_KEY), 10) || 17; } catch (e) {}
    return v;
  }

  function updateProgress() {
    var bar = byId('rprog'), view = byId('chapterView'), content = byId('chContent'), pane = byId('chTextPane');
    if (!bar || !view || !content || !pane) return;
    var visible = view.style.display !== 'none' && pane.style.display !== 'none';
    bar.style.display = visible ? 'block' : 'none';
    if (!visible) return;
    var r = content.getBoundingClientRect();
    var total = Math.max(1, r.height - window.innerHeight * 0.6);
    var pct = Math.max(0, Math.min(1, (-r.top + window.innerHeight * 0.2) / total));
    bar.firstChild.style.width = (pct * 100).toFixed(1) + '%';
  }

  function setupSpy(toc) {
    if (observer) { observer.disconnect(); observer = null; }
    tocLinks = tocBox ? Array.prototype.slice.call(tocBox.querySelectorAll('a')) : [];
    if (!('IntersectionObserver' in window) || !tocLinks.length) return;
    var current = null;
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          current = e.target.id;
          tocLinks.forEach(function (a) {
            var on = a.getAttribute('data-t') === current;
            if (on) { a.setAttribute('aria-current', 'true'); keepVisible(a); } else a.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-10% 0px -80% 0px', threshold: 0 });
    toc.forEach(function (x) { var h = byId(x.id); if (h) observer.observe(h); });
  }
  function keepVisible(a) {
    var box = tocBox && tocBox.scrollHeight > tocBox.clientHeight ? tocBox : null;
    if (!box || window.getComputedStyle(box).position !== 'sticky') return;
    var top = a.offsetTop - box.offsetTop, bottom = top + a.offsetHeight;
    if (top < box.scrollTop + 30) box.scrollTop = Math.max(0, top - 40);
    else if (bottom > box.scrollTop + box.clientHeight - 30) box.scrollTop = bottom - box.clientHeight + 40;
  }

  /* picture zoom */
  var lb = null, lastFocus = null;
  function ensureLightbox() {
    if (lb) return lb;
    lb = document.createElement('div');
    lb.id = 'rlb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Enlarged figure');
    lb.innerHTML = '<button type="button" class="ghost" aria-label="Close">\u2715 Close</button><img alt="">';
    document.body.appendChild(lb);
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'BUTTON') closeLightbox(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.style.display === 'flex') closeLightbox(); });
    return lb;
  }
  function openLightbox(img) {
    ensureLightbox();
    lastFocus = document.activeElement;
    var big = lb.querySelector('img'); big.src = img.src; big.alt = img.alt || '';
    lb.style.display = 'flex'; lb.querySelector('button').focus();
  }
  function closeLightbox() { lb.style.display = 'none'; if (lastFocus && lastFocus.focus) lastFocus.focus(); }

  function init() {
    var content = byId('chContent'); if (!content || content.getAttribute('data-ready')) return;
    content.setAttribute('data-ready', '1');
    content.addEventListener('click', function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute('data-zoom')) openLightbox(t); });
    content.addEventListener('keydown', function (e) {
      var t = e.target;
      if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('data-zoom')) { e.preventDefault(); openLightbox(t); }
    });
    var m = byId('rfsm'), p = byId('rfsp');
    if (m) m.onclick = function () { setFs(getFs() - 1); };
    if (p) p.onclick = function () { setFs(getFs() + 1); };
    var bar = document.createElement('div'); bar.id = 'rprog'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>';
    document.body.appendChild(bar);
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    setFs(getFs());
  }

  window.renderReader = function (blocks) {
    init();
    var out = build(blocks || []);
    var content = byId('chContent');
    content.innerHTML = out.html;
    tocBox = byId('chToc');
    if (tocBox) {
      tocBox.innerHTML = out.toc.length
        ? '<details open><summary>In this chapter</summary><div class="rt">In this chapter</div>' +
          out.toc.map(function (x) {
            return '<a class="l' + x.l + '" href="#' + x.id + '" data-t="' + x.id + '">' + esc(x.text) + '</a>';
          }).join('') + '</details>'
        : '';
      if (window.matchMedia && window.matchMedia('(max-width:900px)').matches) {
        var d = tocBox.querySelector('details'); if (d) d.removeAttribute('open');
      }
    }
    var meta = byId('rcount');
    if (meta) meta.textContent = 'About ' + Math.max(1, Math.round(out.words / 200)) + ' min read \u00b7 ' + out.figs + ' figures';
    setupSpy(out.toc);
    window.scrollTo(0, 0);
    setTimeout(updateProgress, 60);
  };
  window.hideReaderProgress = function () { var b = byId('rprog'); if (b) b.style.display = 'none'; };
})();
