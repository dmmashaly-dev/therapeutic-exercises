/* English / Arabic switch for the interface labels.
   The book text itself (#chContent) always stays in English.
   toggleLang() and applyLang() are called by index.html. */
(function () {
  var KEY = 'te_lang';
  var AR = {
    'Sign In': 'تسجيل الدخول', 'Sign Out': 'تسجيل الخروج', 'Admin Sign In': 'دخول المشرف',
    '🔐 Student Sign-In': '🔐 دخول الطالب', '👨\u200d🏫 Instructor / Admin Sign-In': '👨\u200d🏫 دخول المشرف / الدكتور',
    'Enter the personal code given to you by your instructor.': 'أدخل الكود الشخصي الذي أعطاه لك الدكتور.',
    'Therapeutic Exercises': 'التمارين العلاجية', 'Therapeutic': 'التمارين', 'Exercises': 'العلاجية',
    'Physical Therapy Department': 'قسم العلاج الطبيعي', 'Physical Therapy Department — Buraydah Colleges': 'قسم العلاج الطبيعي — كليات بريدة',
    'Buraydah Colleges': 'كليات بريدة', 'BURAYDAH': 'بريدة', 'COLLEGES': 'الكليات',
    'The Official Course Book — Buraydah Colleges': 'الكتاب الرسمي للمقرر — كليات بريدة',
    '📚 5 Chapters + 2 Appendices': '📚 5 فصول + ملحقان', '📝 49 Test Questions': '📝 49 سؤال اختبار',
    '🎬 30 Demonstration Videos': '🎬 30 فيديو توضيحي',
    '📖 About This Book': '📖 عن الكتاب', '🗂️ Chapters of the Book': '🗂️ فصول الكتاب', '🗂️ Your Chapters': '🗂️ فصولك',
    '📊 Study Dashboard': '📊 لوحة الدراسة', '📅 Academic Week Alert': '📅 تنبيه الأسبوع الدراسي',
    '🗓️ Academic Calendar — Second Semester 1448/1449 AH': '🗓️ التقويم الأكاديمي — الفصل الثاني 1448/1449 هـ',
    '🔗 References &amp; Useful Links': '🔗 المراجع وروابط مفيدة', '🔗 References & Useful Links': '🔗 المراجع وروابط مفيدة',
    'Back to Dashboard': 'العودة للوحة الدراسة', '← Back to Dashboard': '← العودة للوحة الدراسة',
    'Book progress': 'تقدم الكتاب', 'Chapter tests passed': 'اختبارات الفصول المُجتازة', 'Total study time': 'إجمالي وقت الدراسة',
    '⏱️ Study time:': '⏱️ وقت الدراسة:', 'Passed': 'ناجح', 'Not started': 'لم يبدأ', 'Not started yet': 'لم يبدأ بعد',
    '🔒 Locked — pass the previous test': '🔒 مغلق — اجتز الاختبار السابق', '🔒 Locked': '🔒 مغلق',
    '▶ Open Chapter': '▶ افتح الفصل', 'Start the Test': 'ابدأ الاختبار', 'Submit Test': 'سلّم الاختبار',
    'Written Review Questions': 'أسئلة المراجعة الكتابية', 'Text size': 'حجم الخط',
    'Book review questions': 'أسئلة مراجعة الكتاب', 'In this chapter': 'في هذا الفصل',
    'This appendix has no test.': 'هذا الملحق ليس له اختبار.', 'Loading… please wait': 'جارٍ التحميل… من فضلك انتظر',
    '↗ Open Chapter PDF in a New Tab': '↗ افتح PDF الفصل في تبويب جديد', 'Open the Original Book PDF (with images)': 'افتح الكتاب الأصلي PDF (بالصور)',
    'The original printed pages: every image in its place, exactly as in the book.': 'صفحات الكتاب الأصلية: كل صورة في مكانها كما في الكتاب.',
    '📄 Text & Images': '📄 النص والصور', '📖 Book Pages (PDF)': '📖 صفحات الكتاب PDF',
    'Instructor Dashboard': 'لوحة المشرف', 'Statistics by Chapter': 'إحصاءات حسب الفصل', 'Statistics by Student': 'إحصاءات حسب الطالب',
    'Total students': 'إجمالي الطلاب', 'Started studying': 'بدأوا الدراسة', 'Passed all 5 tests': 'اجتازوا الاختبارات الخمسة',
    'Average best score': 'متوسط أفضل درجة', 'Total study time (all students)': 'إجمالي وقت الدراسة (كل الطلاب)',
    'Average study time / student': 'متوسط وقت الدراسة / طالب', 'Pass rate': 'نسبة النجاح', 'Total attempts': 'إجمالي المحاولات',
    'Students attempted': 'الطلاب المحاولون', 'Average best': 'متوسط الأفضل', 'Total study': 'إجمالي الدراسة', 'Tests passed': 'اختبارات ناجحة',
    'Student': 'الطالب', 'Code': 'الكود', 'Academic No.': 'الرقم الأكاديمي', 'Chapter': 'الفصل', 'Week': 'الأسبوع', 'Notes': 'ملاحظات',
    'From (Sunday)': 'من (الأحد)', 'To (Thursday)': 'إلى (الخميس)'
  };
  var AR_RULES = [
    [/^Week (\d+)$/, function (m) { return 'الأسبوع ' + m[1]; }],
    [/^Chapter (\d+)$/, function (m) { return 'الفصل ' + m[1]; }],
    [/^Appendix$/, function () { return 'ملحق'; }],
    [/^📝 Chapter Test — (\d+) questions$/, function (m) { return '📝 اختبار الفصل — ' + m[1] + ' سؤال'; }],
    [/^🎬 Demonstration Videos \((\d+)\)$/, function (m) { return '🎬 فيديوهات توضيحية (' + m[1] + ')'; }],
    [/^(\d+) days$/, function (m) { return m[1] + ' يوم'; }]
  ];
  var EN_TABS = { 'tabText': '📄 Text & Images', 'tabPdf': '📖 Book Pages (PDF)' };

  function getLang() { try { return localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'; } catch (e) { return 'en'; } }
  function setLang(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }

  function tr(text) {
    var t = text.trim();
    if (AR[t]) return text.replace(t, AR[t]);
    for (var i = 0; i < AR_RULES.length; i++) {
      var m = t.match(AR_RULES[i][0]);
      if (m) return text.replace(t, AR_RULES[i][1](m));
    }
    return null;
  }

  window.applyLang = function () {
    var lang = getLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var btn = document.getElementById('langBtn');
    if (btn) btn.textContent = lang === 'ar' ? '🌐 English' : '🌐 العربية';
    var skip = document.getElementById('chContent');
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n, nodes = [];
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var p = node.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) || (skip && skip.contains(node)) || p.id === 'langBtn') return;
      if (!node.nodeValue.trim()) return;
      if (lang === 'ar') {
        if (node._en === undefined) {
          var out = tr(node.nodeValue);
          if (out !== null && out !== node.nodeValue) { node._en = node.nodeValue; node.nodeValue = out; }
        }
      } else if (node._en !== undefined) {
        node.nodeValue = node._en; node._en = undefined;
      }
    });
    /* the two tab buttons ship in Arabic in the old page; show them in the chosen language */
    Object.keys(EN_TABS).forEach(function (id) {
      var b = document.getElementById(id); if (!b) return;
      var arText = id === 'tabText' ? '📄 النص والصور' : '📖 صفحات الكتاب PDF';
      b.textContent = lang === 'ar' ? arText : EN_TABS[id];
    });
    var inputs = { code: ['YOUR CODE', 'الكود الخاص بك'], adminCode: ['ADMIN CODE', 'كود المشرف'] };
    Object.keys(inputs).forEach(function (id) {
      var el = document.getElementById(id); if (el) el.placeholder = inputs[id][lang === 'ar' ? 1 : 0];
    });
  };

  window.toggleLang = function () { setLang(getLang() === 'ar' ? 'en' : 'ar'); window.applyLang(); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', window.applyLang);
  else window.applyLang();
})();
