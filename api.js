/* Backend bridge.
   With API_URL set: talks to the Apps Script backend (Google Sheet).
   Without it: DEMO mode in this browser only, for previewing the site. */
(function () {
  var PASS = 60;
  function demoState() {
    try { return JSON.parse(localStorage.getItem('te_demo') || '{}'); } catch (e) { return {}; }
  }
  function saveDemo(s) { try { localStorage.setItem('te_demo', JSON.stringify(s)); } catch (e) {} }
  function demoDashboard() {
    var st = demoState(), total = 0, passedCount = 0;
    var chapters = CHAPTER_META.map(function (c, idx) {
      var secs = (st.study || {})[c.id] || 0; total += secs;
      var best = (st.best || {})[c.id]; if (best == null) best = null;
      var passed = best != null && best >= PASS; if (passed) passedCount++;
      var prev = idx === 0 || (c.appendix
        ? ((st.best || {}).ch5 != null && st.best.ch5 >= PASS)
        : (CHAPTER_META[idx - 1] && (st.best || {})[CHAPTER_META[idx - 1].id] >= PASS));
      return { id: c.id, no: c.no, title: c.title, pages: c.pages, topics: c.topics,
        appendix: !!c.appendix, videos: CHAPTER_VIDEOS[c.id] || [],
        quizCount: (DEMO_QUIZZES[c.id] || []).length, studySeconds: secs,
        bestPercent: best, attempts: (st.attempts || {})[c.id] || 0,
        passed: passed, unlocked: !!prev };
    });
    return { chapters: chapters, totalStudySeconds: total, passedCount: passedCount,
      testCount: 5, passPercent: PASS, links: DEFAULT_LINKS };
  }
  function demoCall(action, args) {
    var st = demoState();
    if (action === 'login') {
      var code = String(args[0] || '').trim().toUpperCase();
      if (code === 'ADMIN2026') {
        var d = demoDashboard();
        return { ok: true, admin: true, name: 'Instructor', settings: {},
          dashboard: { students: [{ code: 'DEMO2026', name: 'Demo Student', academic: '000000',
            active: true, totalStudySeconds: d.totalStudySeconds, passedCount: d.passedCount,
            averageBest: null, chapters: d.chapters.map(function (c) {
              return { id: c.id, bestPercent: c.bestPercent, studySeconds: c.studySeconds, attempts: c.attempts }; }) }],
            links: DEFAULT_LINKS, passPercent: PASS,
            stats: { totalStudents: 1, started: d.totalStudySeconds > 0 ? 1 : 0,
              notStarted: d.totalStudySeconds > 0 ? 0 : 1, finishedAll: d.passedCount >= 5 ? 1 : 0,
              totalStudySeconds: d.totalStudySeconds, averageStudySeconds: d.totalStudySeconds,
              averageScore: null },
            chapterStats: d.chapters.slice(0, 5).map(function (c) {
              return { id: c.id, title: 'Chapter ' + c.no + ' — ' + c.title,
                attempted: c.attempts ? 1 : 0, passed: c.passed ? 1 : 0,
                passRate: c.attempts ? (c.passed ? 100 : 0) : null, averageBest: c.bestPercent,
                totalStudySeconds: c.studySeconds, totalAttempts: c.attempts }; }) } };
      }
      if (code === 'DEMO2026') {
        return { ok: true, admin: false, settings: {},
          student: { code: code, name: 'Demo Student', academic: '000000' },
          dashboard: demoDashboard() };
      }
      return { ok: false, error: 'Demo mode: use DEMO2026 (student) or ADMIN2026 (admin). Set API_URL in config.js for real student codes.' };
    }
    if (action === 'getChapter') {
      var d2 = demoDashboard(), ch = null;
      d2.chapters.forEach(function (c) { if (c.id === args[1]) ch = c; });
      if (!ch || !ch.unlocked) return { ok: false, error: 'Finish and pass the previous chapter test first.' };
      return { ok: true, chapter: ch };
    }
    if (action === 'getQuiz') {
      return { ok: true, passPercent: PASS,
        questions: (DEMO_QUIZZES[args[1]] || []).map(function (q) { return { q: q[0], options: q[1] }; }) };
    }
    if (action === 'submitQuiz') {
      var quiz = DEMO_QUIZZES[args[1]] || [], answers = args[2] || [], score = 0, review = [];
      quiz.forEach(function (q, i) {
        var correct = Number(answers[i]) === q[2]; if (correct) score++;
        review.push({ q: q[0], yourAnswer: q[1][Number(answers[i])], correctAnswer: q[1][q[2]], correct: correct });
      });
      var percent = Math.round(score * 100 / quiz.length);
      st.best = st.best || {}; st.attempts = st.attempts || {};
      st.attempts[args[1]] = (st.attempts[args[1]] || 0) + 1;
      if (st.best[args[1]] == null || percent > st.best[args[1]]) st.best[args[1]] = percent;
      saveDemo(st);
      return { ok: true, score: score, total: quiz.length, percent: percent,
        passed: percent >= PASS, passPercent: PASS, review: review, dashboard: demoDashboard() };
    }
    if (action === 'addStudyTime') {
      st.study = st.study || {};
      st.study[args[1]] = (st.study[args[1]] || 0) + Math.min(60, Number(args[2] || 0));
      saveDemo(st);
      return { ok: true };
    }
    return { ok: false, error: 'Unknown action' };
  }
  function call(action, args) {
    if (!window.API_URL) return Promise.resolve(demoCall(action, args));
    return fetch(window.API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: action, args: args })
    }).then(function (r) { return r.json(); });
  }
  function makeRunner() {
    var runner = { _ok: null, _fail: null };
    runner.withSuccessHandler = function (fn) { runner._ok = fn; return runner; };
    runner.withFailureHandler = function (fn) { runner._fail = fn; return runner; };
    ['login', 'getChapter', 'getQuiz', 'submitQuiz', 'addStudyTime'].forEach(function (action) {
      runner[action] = function () {
        var args = Array.prototype.slice.call(arguments);
        call(action, args).then(function (r) {
          if (action === 'getChapter' && r && r.ok) {
            r.blocks = CONTENT[args[1]] || [];
            r.writtenReview = WRITTEN_REVIEW[args[1]] || [];
          }
          if (runner._ok) runner._ok(r);
        }).catch(function (e) { if (runner._fail) runner._fail(e); });
      };
    });
    return runner;
  }
  window.google = { script: { get run() { return makeRunner(); } } };
})();
