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
      var ar = false; try { ar = localStorage.getItem('te_lang') === 'ar'; } catch (e) {}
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
