/* Dark-mode button and a tidier order for the home page. Only changes looks and order. */
(function () {
  var KEY = 'te_theme';
  function get() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function apply(v) {
    if (!v) v = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', v);
    var b = document.getElementById('themeBtn');
    if (b) {
      var ar = true; try { ar = localStorage.getItem('te_lang') !== 'en'; } catch (e) {}
      var txt = v === 'dark' ? (ar ? '\u2600\uFE0F \u0641\u0627\u062A\u062D' : '\u2600\uFE0F Light') : (ar ? '\uD83C\uDF19 \u062F\u0627\u0643\u0646' : '\uD83C\uDF19 Dark');
      if (b.textContent !== txt) b.textContent = txt;
      b.setAttribute('aria-pressed', v === 'dark');
    }
  }
  apply(get());   /* set early to avoid a flash */
  window.refreshThemeLabel = function () { apply(get()); };

  function init() {
    var lang = document.getElementById('langBtn');
    if (lang && !document.getElementById('themeBtn')) {
      var b = document.createElement('button');
      b.id = 'themeBtn'; b.type = 'button'; b.setAttribute('aria-label', 'Switch dark / light mode');
      b.onclick = function () {
        var now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        set(now); apply(now);
      };
      lang.parentNode.insertBefore(b, lang);
    }
    apply(get());
    /* campus look: a proper sign-in header, a label, a copyright line, and the college logo if assets/img/logo.png exists */
    var gold = document.querySelector('#home > .card.gold');
    if (gold && !gold.querySelector('.loginHead')) {
      var head = document.createElement('div'); head.className = 'loginHead'; head.setAttribute('data-nt', '1');
      head.innerHTML = '<div class="lg"></div><h1>\u0627\u0644\u062A\u0645\u0627\u0631\u064A\u0646 \u0627\u0644\u0639\u0644\u0627\u062C\u064A\u0629</h1>' +
        '<p class="en">Therapeutic Exercises \u2013 Buraydah Private Colleges</p>' +
        '<p class="sub">\u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644\u0643 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0643\u062A\u0627\u0628 \u0648\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0648\u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A</p>';
      gold.insertBefore(head, gold.firstChild);
      var seal = document.getElementById('seal');
      if (seal) head.querySelector('.lg').appendChild(seal.cloneNode(true));
      var lab = document.createElement('label'); lab.className = 'loginLabel'; lab.setAttribute('for', 'code'); lab.setAttribute('data-nt', '1');
      lab.textContent = '\u0627\u0644\u0643\u0648\u062F \u0627\u0644\u0634\u062E\u0635\u064A \u00B7 Personal code';
      var login = gold.querySelector('.login'); if (login) gold.insertBefore(lab, login);
    }
    var inner = document.querySelector('footer .inner');
    if (inner && !inner.querySelector('.copy')) {
      var c = document.createElement('div'); c.className = 'copy'; c.setAttribute('data-nt', '1');
      c.textContent = '\u00A9 2026 \u0643\u0644\u064A\u0627\u062A \u0628\u0631\u064A\u062F\u0629 \u0627\u0644\u0623\u0647\u0644\u064A\u0629 \u2013 \u0627\u0644\u062A\u0645\u0627\u0631\u064A\u0646 \u0627\u0644\u0639\u0644\u0627\u062C\u064A\u0629 \u2013 \u0627\u0644\u0639\u0644\u0627\u062C \u0627\u0644\u0637\u0628\u064A\u0639\u064A';
      inner.appendChild(c);
    }
    var probe = new Image();
    probe.onload = function () {
      document.querySelectorAll('.seal').forEach(function (s) { s.innerHTML = '<img src="assets/img/logo.png" alt="Buraydah Colleges">'; });
    };
    probe.src = 'assets/img/logo.png';
    /* home page order: sign-in, week alert, chapters first; the long "About" text after them */
    var home = document.getElementById('home');
    if (home && !home.getAttribute('data-ordered')) {
      home.setAttribute('data-ordered', '1');
      var kids = Array.prototype.slice.call(home.children);
      var about = kids.filter(function (k) { return /About This Book/.test(k.textContent.slice(0, 40)); })[0];
      var signin = home.querySelector('.card.gold');
      var alertBox = document.getElementById('calAlertHome');
      var chapters = document.getElementById('toc') && document.getElementById('toc').closest('.card');
      if (about && signin && alertBox && chapters) {
        home.insertBefore(signin, home.firstChild);
        home.insertBefore(alertBox, signin.nextSibling);
        home.insertBefore(chapters, alertBox.nextSibling);
        home.insertBefore(about, chapters.nextSibling);
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
