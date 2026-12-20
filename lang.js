/* English / Arabic switch for the whole interface.
   Everything around the book is translated: menus, cards, chapter names and topics, videos, calendar,
   dashboards, tests and messages. The book text itself and the test questions stay in English (#chContent and quiz).
   index.html calls toggleLang() and applyLang(). */
(function () {
  var KEY = 'te_lang';
  var EXACT = {
    /* header / home */
    'Buraydah Colleges': 'كليات بريدة', 'BURAYDAH': 'بريدة', 'COLLEGES': 'الكليات',
    'Physical Therapy Department': 'قسم العلاج الطبيعي',
    'Physical Therapy Department — Buraydah Colleges': 'قسم العلاج الطبيعي — كليات بريدة',
    'Therapeutic': 'التمارين', 'Exercises': 'العلاجية', 'Therapeutic Exercises': 'التمارين العلاجية',
    'Dr. Mohamed Mashaly, PhD': 'د. محمد مشالي، دكتوراه',
    '· Assistant Professor of Physical Therapy': '· أستاذ مساعد العلاج الطبيعي',
    'Assistant Professor of Physical Therapy': 'أستاذ مساعد العلاج الطبيعي',
    'The Official Course Book — Buraydah Colleges': 'الكتاب الرسمي للمقرر — كليات بريدة',
    '📚 5 Chapters + 2 Appendices': '📚 5 فصول + ملحقان', '🎬 30 Demonstration Videos': '🎬 30 فيديو توضيحي',
    '📝 49 Test Questions': '📝 49 سؤال اختبار', '📊 Study Dashboard': '📊 لوحة الدراسة',
    '📖 About This Book': '📖 عن الكتاب', '🔐 Sign In': '🔐 تسجيل الدخول', 'Students and instructors: enter your personal code.': 'للطلاب والدكتور: أدخل كودك الشخصي.',
    '👨\u200d🏫 Instructor / Admin Sign-In': '👨\u200d🏫 دخول المشرف / الدكتور',
    'Enter the personal code given to you by your instructor.': 'أدخل الكود الشخصي الذي أعطاه لك الدكتور.',
    'Sign In': 'تسجيل الدخول', 'Admin Sign In': 'دخول المشرف', 'Sign Out': 'تسجيل الخروج',
    '🗂️ Chapters of the Book': '🗂️ فصول الكتاب', '🗂️ Your Chapters': '🗂️ فصولك',
    '🔗 References & Useful Links': '🔗 المراجع وروابط مفيدة', '🔗 References &amp; Useful Links': '🔗 المراجع وروابط مفيدة',
    '🗓️ Academic Calendar — Second Semester 1448/1449 AH': '🗓️ التقويم الأكاديمي — الفصل الدراسي الثاني 1448/1449 هـ',
    'For Dr. Mohamed Mashaly only — student statistics, study time and test results.': 'للدكتور محمد مشالي فقط — إحصاءات الطلاب ووقت الدراسة ونتائج الاختبارات.',
    '19 study weeks · 17 January – 24 June 2027 · Final exams in Week 19 (20–24 June 2027).': '19 أسبوعاً دراسياً · 17 يناير – 24 يونيو 2027 · الاختبارات النهائية في الأسبوع 19 (20–24 يونيو 2027).',
    'Master the foundations of therapeutic exercise — range of motion, stretching, joint mobilization and resistance training — with demonstration videos, chapter tests and your own study dashboard.':
      'أتقن أساسيات التمارين العلاجية — المدى الحركي، والإطالة، وتحريك المفاصل، وتمارين المقاومة — مع فيديوهات توضيحية واختبارات للفصول ولوحة دراسة خاصة بك.',
    /* dashboard */
    'Total study time': 'إجمالي وقت الدراسة', 'Chapter tests passed': 'اختبارات الفصول المُجتازة',
    'Average best score': 'متوسط أفضل درجة', 'Book progress': 'تقدم الكتاب',
    'Study the chapters in order. You must answer every question in each chapter test, and pass it, before the next chapter opens.':
      'ادرس الفصول بالترتيب. يجب أن تجيب عن كل أسئلة اختبار الفصل وتجتازه قبل أن يُفتح الفصل التالي.',
    'Open the Original Book PDF (with images)': 'افتح الكتاب الأصلي PDF (بالصور)',
    'Not started': 'لم يبدأ', 'Not started yet': 'لم يبدأ بعد', '✓ Passed': '✓ ناجح', 'Passed': 'ناجح',
    'try again': 'حاول مرة أخرى', '🔒 Locked — pass the previous test': '🔒 مغلق — اجتز الاختبار السابق',
    '🔒 Locked': '🔒 مغلق', '▶ Open Chapter': '▶ افتح الفصل', '⏱️ Study time:': '⏱️ وقت الدراسة:', '⏱️ Study time: ': '⏱️ وقت الدراسة: ',
    'Appendix': 'ملحق', 'Fundamental & Derived Positions': 'الأوضاع الأساسية والمشتقة', 'Assignment Topics for Presentation': 'موضوعات التكليفات للعرض',
    /* calendar */
    '📅 Academic Week Alert': '📅 تنبيه الأسبوع الدراسي', 'The second semester has ended.': 'انتهى الفصل الدراسي الثاني.',
    'left until the final exams (20 June 2027). Keep up with your chapters and tests every week.': 'متبقية حتى الاختبارات النهائية (20 يونيو 2027). واظب على فصولك واختباراتك كل أسبوع.',
    'Week': 'الأسبوع', 'From (Sunday)': 'من (الأحد)', 'To (Thursday)': 'إلى (الخميس)', 'Notes': 'ملاحظات', 'Holiday': 'إجازة',
    'Ramadan': 'رمضان', 'Founding Day: 22 Feb': 'يوم التأسيس: 22 فبراير', 'Founding Day': 'يوم التأسيس',
    'Eid al-Fitr holiday': 'إجازة عيد الفطر', 'Eid al-Adha holiday': 'إجازة عيد الأضحى',
    'classes resume Sun 14 Mar': 'تُستأنف الدراسة الأحد 14 مارس', 'classes resume Sun 23 May': 'تُستأنف الدراسة الأحد 23 مايو',
    'Final exams': 'الاختبارات النهائية', 'end of second semester': 'نهاية الفصل الدراسي الثاني',
    'Final exams were 20–24 June 2027.': 'كانت الاختبارات النهائية 20–24 يونيو 2027.',
    /* chapter view */
    'Back to Dashboard': 'العودة للوحة الدراسة', '← Back to Dashboard': '← العودة للوحة الدراسة',
    '↗ Open Chapter PDF in a New Tab': '↗ افتح PDF الفصل في تبويب جديد',
    'The original printed pages: every image in its place, exactly as in the book.': 'صفحات الكتاب الأصلية: كل صورة في مكانها كما في الكتاب.',
    '📄 Text & Images': '📄 النص والصور', '📖 Book Pages (PDF)': '📖 صفحات الكتاب PDF',
    'Written Review Questions': 'أسئلة المراجعة الكتابية', 'Text size': 'حجم الخط',
    'Book review questions': 'أسئلة مراجعة الكتاب', 'In this chapter': 'في هذا الفصل',
    'This appendix has no test.': 'هذا الملحق ليس له اختبار.', 'Loading… please wait': 'جارٍ التحميل… من فضلك انتظر',
    '🎬 Demonstration Videos': '🎬 فيديوهات توضيحية', 'Start the Test': 'ابدأ الاختبار', 'Submit Test': 'سلّم الاختبار',
    'You must answer': 'يجب أن تجيب عن', 'all': 'جميع',
    'Well done — you passed. The next chapter is now open on your dashboard.': 'أحسنت — لقد نجحت. الفصل التالي مفتوح الآن في لوحتك.',
    /* admin */
    'Instructor Dashboard': 'لوحة المشرف',
    'Student statistics: study time, progress and best score in each chapter test. Full details are also in the Results and Progress sheets.':
      'إحصاءات الطلاب: وقت الدراسة والتقدم وأفضل درجة في كل اختبار فصل. التفاصيل الكاملة موجودة أيضاً في شيتي النتائج والتقدم.',
    'Statistics by Chapter': 'إحصاءات حسب الفصل', 'Statistics by Student': 'إحصاءات حسب الطالب',
    'Total students': 'إجمالي الطلاب', 'Started studying': 'بدأوا الدراسة', 'Passed all 5 tests': 'اجتازوا الاختبارات الخمسة',
    'Total study time (all students)': 'إجمالي وقت الدراسة (كل الطلاب)', 'Average study time / student': 'متوسط وقت الدراسة / طالب',
    'Chapter': 'الفصل', 'Students attempted': 'الطلاب المحاولون', 'Pass rate': 'نسبة النجاح', 'Average best': 'متوسط الأفضل',
    'Total attempts': 'إجمالي المحاولات', 'Student': 'الطالب', 'Code': 'الكود', 'Academic No.': 'الرقم الأكاديمي',
    'Total study': 'إجمالي الدراسة', 'Tests passed': 'اختبارات ناجحة', 'inactive': 'غير نشط',
    'Ch1': 'ف1', 'Ch2': 'ف2', 'Ch3': 'ف3', 'Ch4': 'ف4', 'Ch5': 'ف5',
    'No students yet — add them in the Students sheet.': 'لا يوجد طلاب بعد — أضفهم في شيت الطلاب.',
    /* chapter titles & topics */
    'Introduction to Therapeutic Exercise': 'مقدمة في التمارين العلاجية', 'Range of Motion Exercises': 'تمارين المدى الحركي',
    'Stretching Exercises': 'تمارين الإطالة', 'Mobilization': 'تحريك المفاصل', 'Resistance Exercises': 'تمارين المقاومة',
    'Appendix I — Fundamental & Derived Positions': 'الملحق الأول — الأوضاع الأساسية والمشتقة',
    'Appendix II — Assignment Topics for Presentation': 'الملحق الثاني — موضوعات التكليفات للعرض',
    'Introduction to exercise': 'مقدمة عن التمرين', 'Definition of therapeutic exercise': 'تعريف التمرين العلاجي',
    'Components of physical function: key terms': 'مكونات الوظيفة البدنية: المصطلحات الأساسية',
    'Types of therapeutic exercise interventions': 'أنواع التدخلات بالتمارين العلاجية', 'Phases of exercise progression': 'مراحل تدرّج التمرين',
    'Impairments, activity limitations & risk factors': 'القصور وقيود النشاط وعوامل الخطر',
    'Prevention: primary, secondary, tertiary': 'الوقاية: الأولية والثانوية والثلاثية',
    'Types of ROM: passive, active, active-assistive': 'أنواع المدى الحركي: السلبي والنشط والنشط المساعَد',
    'Indications, goals & limitations of ROM': 'دواعي المدى الحركي وأهدافه وحدوده', 'Precautions & contraindications': 'الاحتياطات وموانع الاستعمال',
    'Principles & procedures for applying ROM': 'مبادئ وإجراءات تطبيق المدى الحركي',
    'Upper & lower extremity ROM techniques': 'تقنيات المدى الحركي للطرفين العلوي والسفلي', 'Self-assisted ROM': 'المدى الحركي بالمساعدة الذاتية',
    'Continuous passive motion (CPM)': 'الحركة السلبية المستمرة (CPM)',
    'Terminology: flexibility, hypomobility, contracture': 'المصطلحات: المرونة وقلة الحركة والتقلص', 'Types of contracture': 'أنواع التقلص',
    'Types of stretching techniques': 'أنواع تقنيات الإطالة', 'Determinants of stretching interventions': 'محددات تدخلات الإطالة',
    'Indications & contraindications': 'الدواعي وموانع الاستعمال', 'Preparation for stretching': 'التحضير للإطالة',
    'Upper & lower extremity stretching techniques': 'تقنيات إطالة الطرفين العلوي والسفلي',
    'Principles of joint mobilization / manipulation': 'مبادئ تحريك المفاصل / التلاعب اليدوي',
    'Terminology: physiological vs accessory movements': 'المصطلحات: الحركات الفسيولوجية مقابل الإضافية',
    'Roll, slide, spin, compression, traction': 'التدحرج والانزلاق والدوران والضغط والشد',
    'Non-thrust oscillation & sustained techniques': 'التذبذب بلا دفع والتقنيات المستمرة',
    'Contraindications & precautions': 'موانع الاستعمال والاحتياطات', 'Shoulder, elbow, wrist & hand mobilization': 'تحريك الكتف والكوع والرسغ واليد',
    'Hip, knee & ankle mobilization': 'تحريك الورك والركبة والكاحل',
    'Muscle performance: strength, power, endurance': 'الأداء العضلي: القوة والقدرة والتحمل',
    'Overload, SAID & reversibility principles': 'مبادئ الحمل الزائد والتكيف النوعي (SAID) والانعكاس',
    'Manual & mechanical resistance exercise': 'تمارين المقاومة اليدوية والميكانيكية', 'Isometric exercise: types & indications': 'التمرين الثابت: الأنواع والدواعي',
    'Upper & lower extremity resistance techniques': 'تقنيات المقاومة للطرفين العلوي والسفلي', 'Equipment for resistance training': 'أدوات تدريب المقاومة',
    'Fundamental positions': 'الأوضاع الأساسية', 'Positions derived from lying, sitting & kneeling': 'الأوضاع المشتقة من الاستلقاء والجلوس والركوع',
    'Positions derived from standing & hanging': 'الأوضاع المشتقة من الوقوف والتعلّق',
    'Positions derived by moving the arms, legs & trunk': 'الأوضاع المشتقة بتحريك الذراعين والساقين والجذع',
    'Aerobic & anaerobic exercises': 'التمارين الهوائية واللاهوائية', 'Coordination exercises': 'تمارين التوافق',
    'Balance exercises': 'تمارين التوازن', 'Relaxation exercises': 'تمارين الاسترخاء',
    /* links */
    'PT Courses — Telegram channel': 'PT Courses — قناة تيليجرام', 'Courses & physiotherapy resources': 'دورات وموارد العلاج الطبيعي',
    'Evidence-based physiotherapy knowledge base': 'قاعدة معرفة العلاج الطبيعي المبنية على الأدلة',
    'Physiopedia — Introduction to Therapeutic Exercise': 'Physiopedia — مقدمة في التمارين العلاجية',
    'Physiopedia — Neuromuscular Reeducation': 'Physiopedia — إعادة التأهيل العصبي العضلي', 'Physiopedia — Muscle Strain': 'Physiopedia — الشد العضلي',
    'Physiopedia — Injury & Healing in Sports Physiotherapy': 'Physiopedia — الإصابة والشفاء في العلاج الطبيعي الرياضي',
    'Physiopedia — Rehabilitation in Sport': 'Physiopedia — التأهيل في الرياضة', 'Physiopedia — Physical Activity': 'Physiopedia — النشاط البدني',
    'From the book references': 'من مراجع الكتاب', 'Book reference (Appendix I)': 'مرجع الكتاب (الملحق الأول)', 'Watch on YouTube': 'شاهد على يوتيوب',
    /* videos */
    'Application of Passive ROM (PROM)': 'تطبيق المدى الحركي السلبي (PROM)', 'Scapular, elbow & forearm ROM techniques': 'تقنيات المدى الحركي للوح الكتف والكوع والساعد',
    'Hip extension, abduction & adduction ROM': 'المدى الحركي لبسط الورك وتبعيده وتقريبه', 'Cervical & lumbar spine ROM': 'المدى الحركي للعمود الفقري العنقي والقطني',
    'Continuous Passive Motion (CPM)': 'الحركة السلبية المستمرة (CPM)', 'Pre-contraction stretching / PNF': 'الإطالة بالانقباض المسبق / PNF',
    'Shoulder flexion stretch': 'إطالة ثني الكتف', 'Shoulder hyperextension stretch': 'إطالة فرط بسط الكتف', 'Shoulder internal rotation stretch': 'إطالة التدوير الداخلي للكتف',
    'Elbow flexion stretch': 'إطالة ثني الكوع', 'Wrist extension & flexion stretch': 'إطالة بسط الرسغ وثنيه', 'Hip extension & abduction stretch': 'إطالة بسط الورك وتبعيده',
    'Hip adduction & external rotation stretch': 'إطالة تقريب الورك وتدويره الخارجي', 'Knee & ankle stretching techniques': 'تقنيات إطالة الركبة والكاحل',
    'Ankle dorsiflexion stretch (gastrocnemius)': 'إطالة ثني الكاحل الظهري (العضلة التوأمية)', 'Glenohumeral distraction': 'تفريج مفصل الكتف',
    'Glenohumeral caudal glide': 'الانزلاق الذيلي لمفصل الكتف', 'Glenohumeral posterior glide': 'الانزلاق الخلفي لمفصل الكتف', 'Glenohumeral anterior glide': 'الانزلاق الأمامي لمفصل الكتف',
    'Scapulothoracic soft-tissue mobilization': 'تحريك الأنسجة الرخوة للوح الكتف والصدر', 'Elbow & forearm complex mobilization': 'تحريك مركب الكوع والساعد',
    'Humeroulnar & humeroradial mobilization': 'تحريك المفصل العضدي الزندي والعضدي الكعبري', 'Hip distraction & posterior glide': 'تفريج الورك والانزلاق الخلفي',
    'Hip anterior glide': 'الانزلاق الأمامي للورك', 'Patellofemoral joint mobilization': 'تحريك المفصل الرضفي الفخذي',
    'Talocrural distraction & dorsal glide': 'تفريج المفصل الكعبي الظنبوبي والانزلاق الظهري', 'Talocrural ventral glide & subtalar glides': 'الانزلاق البطني للكاحل وانزلاقات المفصل تحت الكعبي',
    'Upper extremity manual resistance techniques': 'تقنيات المقاومة اليدوية للطرف العلوي', 'Wrist & hip resistance techniques': 'تقنيات المقاومة للرسغ والورك',
    'Knee flexion — manual resistance': 'ثني الركبة — مقاومة يدوية'
  };
  var PREFIX = [
    ['is a practical guide to exercise prescription', 'هو دليل عملي لوصف التمارين في ممارسة العلاج الطبيعي. يوضح الفرق بين التمرين العام والتمرين العلاجي — وهو الأداء المنظّم والمخطط للحركات أو الأوضاع أو الأنشطة البدنية بهدف علاج القصور أو الوقاية منه، وتحسين الوظيفة البدنية أو استعادتها أو تعزيزها، والوقاية من عوامل الخطر الصحية أو تقليلها، وتحقيق أفضل صحة ولياقة وإحساس بالعافية.'],
    ['The book takes the student step by step', 'يأخذ الكتاب الطالب خطوة بخطوة عبر أساسيات التمرين العلاجي، وتمارين المدى الحركي، والإطالة، وتحريك المفاصل، وتمارين المقاومة، مع إرشادات واضحة لوضع اليدين وخطوات التنفيذ للطرف العلوي والطرف السفلي والعمود الفقري. وينتهي كل فصل بأسئلة مراجعة واختبار اختيار من متعدد، وتدعم الفيديوهات التوضيحية التقنيات على امتداد الكتاب. ويغطي الملحقان أوضاع البدء الأساسية والمشتقة وموضوعات التكليفات للعرض.'],
    ['On this platform you will study the book', 'في هذه المنصة ستدرس الكتاب فصلاً بفصل، وتشاهد الفيديوهات التوضيحية، وتؤدي اختبار نهاية كل فصل. وتسجّل لوحتك وقت دراستك ونتائج اختباراتك أثناء تقدمك.']
  ];
  var MONTHS = { Jan: 'يناير', Feb: 'فبراير', Mar: 'مارس', Apr: 'أبريل', May: 'مايو', Jun: 'يونيو', Jul: 'يوليو', Aug: 'أغسطس', Sep: 'سبتمبر', Oct: 'أكتوبر', Nov: 'نوفمبر', Dec: 'ديسمبر' };
  var MRE = '(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)';

  function dates(s) { return s.replace(new RegExp('(\\d{1,2})\\s' + MRE + '\\b', 'g'), function (m, d, mo) { return d + ' ' + MONTHS[mo]; }); }
  function time(s) {
    return s.replace(/^(\d+)h (\d+)m$/, '$1 س $2 د').replace(/^(\d+)m$/, '$1 د');
  }
  var RULES = [
    [/^Book pages? ([^·]+)$/, function (m) { return 'صفحات الكتاب ' + m[1]; }],
        [/^Pages? ([\d–-]+)$/, function (m) { return (m[1].indexOf('–') > -1 || m[1].indexOf('-') > -1 ? 'الصفحات ' : 'صفحة ') + m[1]; }],
    [/^Appendix (I{1,2})$/, function (m) { return m[1] === 'I' ? 'ملحق 1' : 'ملحق 2'; }],
    [/^Chapter (\d+) — (.+)$/, function (m) { return 'الفصل ' + m[1] + ' — ' + t(m[2]); }],
    [/^Chapter (\d+)$/, function (m) { return 'الفصل ' + m[1]; }],
    [/^Week (\d+) \((.+)\)$/, function (m) { return 'الأسبوع ' + m[1] + ' (' + t(m[2]) + ')'; }],
    [/^Week (\d+)$/, function (m) { return 'الأسبوع ' + m[1]; }],
    [/^(\d+) videos$/, function (m) { return m[1] + ' فيديو'; }],
    [/^🎬 (\d+) videos$/, function (m) { return '🎬 ' + m[1] + ' فيديو'; }],
    [/^📝 Test: (\d+) questions$/, function (m) { return '📝 الاختبار: ' + m[1] + ' سؤال'; }],
    [/^Attempts: (\d+)$/, function (m) { return 'المحاولات: ' + m[1]; }],
    [/^Best: ([^·]+)$/, function (m) { return 'الأفضل: ' + m[1]; }],
    [/^✓ Passed · (.+)$/, function (m) { return '✓ ناجح · ' + m[1]; }],
    [/^Welcome, (.+)$/, function (m) { return 'مرحباً، ' + m[1]; }],
    [/^Academic number: ([^·]+)$/, function (m) { return 'الرقم الأكاديمي: ' + m[1]; }],
    [/^Pass mark for every chapter test: ([^·]+)$/, function (m) { return 'درجة النجاح في كل اختبار فصل: ' + m[1]; }],
    [/^Your study time in this chapter: ([^·]+)$/, function (m) { return 'وقت دراستك في هذا الفصل: ' + time(m[1]); }],
    [/^Best test score: ([^·]+)$/, function (m) { return 'أفضل درجة في الاختبار: ' + m[1]; }],
    [/^You are now in Week (\d+) of 19 — Second Semester$/, function (m) { return 'أنت الآن في الأسبوع ' + m[1] + ' من 19 — الفصل الدراسي الثاني'; }],
    [/^Second Semester starts (.+) \(Week 1\)$/, function (m) { return 'يبدأ الفصل الدراسي الثاني ' + dates(m[1]) + ' (الأسبوع 1)'; }],
    [/^Next: (.+)$/, function (m) { return 'التالي: ' + t(m[1]); }],
    [/^Coming next: (.+)$/, function (m) { return 'القادم: ' + t(m[1]); }],
    [/^(\d{1,2} \w{3} \d{4}) to (\d{1,2} \w{3} \d{4})$/, function (m) { return 'من ' + dates(m[1]) + ' إلى ' + dates(m[2]); }],
    [/^(\d+) days$/, function (m) { return m[1] + ' يوم'; }],
    [/^📝 Chapter Test — (\d+) questions$/, function (m) { return '📝 اختبار الفصل — ' + m[1] + ' سؤال'; }],
    [/^🎬 Demonstration Videos \((\d+)\)$/, function (m) { return '🎬 فيديوهات توضيحية (' + m[1] + ')'; }],
    [/^questions\. Pass mark: (.+)\. Passing opens the next chapter\.$/, function (m) { return 'أسئلة الاختبار. درجة النجاح: ' + m[1] + '. اجتياز الاختبار يفتح الفصل التالي.'; }],
    [/^Your result: (.+)$/, function (m) { return 'نتيجتك: ' + m[1]; }],
    [/^You need (\d+)% to pass\. Review the chapter and try again\.$/, function (m) { return 'تحتاج ' + m[1] + '% للنجاح. راجع الفصل وحاول مرة أخرى.'; }],
    [/^You still have (\d+) unanswered question\(s\)\. Answer all questions before submitting\.$/, function (m) { return 'لديك ' + m[1] + ' سؤال بلا إجابة. أجب عن كل الأسئلة قبل التسليم.'; }],
    [/^Your answer: (.*)$/, function (m) { return 'إجابتك: ' + m[1]; }],
    [/^Correct answer: (.*)$/, function (m) { return 'الإجابة الصحيحة: ' + m[1]; }],
    [/^About (\d+) min read$/, function (m) { return 'حوالي ' + m[1] + ' دقيقة قراءة'; }],
    [/^(\d+) figures$/, function (m) { return m[1] + ' شكل'; }],
    [/^Demo mode: .*$/, function () { return 'وضع تجريبي: استخدم DEMO2026 (طالب) أو ADMIN2026 (مشرف).'; }]
  ];

  function core(s) {
    var k = s.replace(/\s+/g, ' ').trim();
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(EXACT, k)) return EXACT[k];
    for (var i = 0; i < PREFIX.length; i++) if (k.indexOf(PREFIX[i][0]) === 0) return PREFIX[i][1];
    for (var j = 0; j < RULES.length; j++) {
      var m = k.match(RULES[j][0]);
      if (m) return RULES[j][1](m);
    }
    if (/^\d+h \d+m$|^\d+m$/.test(k)) return time(k);
    if (new RegExp('^\\d{1,2} ' + MRE + ' \\d{4}$').test(k)) return dates(k);
    return null;
  }
  /* translate a piece of text, also piece by piece around " · " and " — " */
  function t(s) {
    var whole = core(s);
    if (whole !== null) return whole;
    var seps = [' · ', ' — '];
    for (var i = 0; i < seps.length; i++) {
      if (s.indexOf(seps[i]) > -1) {
        var any = false;
        var parts = s.split(seps[i]).map(function (p) { var r = core(p); if (r !== null) { any = true; return r; } return p; });
        if (any) return parts.join(seps[i]);
      }
    }
    return s;
  }
  function tr(text) {
    var lead = text.match(/^\s*/)[0], trail = text.match(/\s*$/)[0];
    var core_ = text.trim();
    if (!core_) return null;
    var out = t(core_);
    if (out === core_) return null;
    return lead + out + trail;
  }

  var MSG = {
    'Something went wrong. Try again.': 'حدث خطأ. حاول مرة أخرى.',
    'Finish and pass the previous chapter test first.': 'أنهِ واجتز اختبار الفصل السابق أولاً.',
    'Unknown action': 'إجراء غير معروف'
  };
  var nativeAlert = window.alert ? window.alert.bind(window) : null;
  if (nativeAlert) window.alert = function (m) { nativeAlert(getLang() === 'ar' && MSG[m] ? MSG[m] : m); };

  function getLang() { try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } }
  function setLang(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }
  function setText(el, v) { if (el && el.textContent !== v) el.textContent = v; }

  var busy = false, observer = null, timer = null;
  window.applyLang = function () {
    busy = true;
    var lang = getLang();
    var root = document.documentElement;
    if (root.lang !== lang) root.lang = lang;
    var dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (root.dir !== dir) root.dir = dir;
    setText(document.getElementById('langBtn'), lang === 'ar' ? '🌐 English' : '🌐 العربية');
    var skipA = document.getElementById('chContent'), skipB = document.getElementById('quizArea');
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, nodes = [];
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var p = node.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) || p.id === 'langBtn' || p.id === 'themeBtn') return;
      if (skipA && skipA.contains(node)) return;
      if (!node.nodeValue.trim()) return;
      if (p.closest && p.closest('[data-nt]')) return;
      var inQuiz = skipB && skipB.contains(node);
      if (lang === 'ar') {
        if (node._en === undefined) {
          /* test questions and options stay English; the labels around them are translated */
          if (inQuiz && p.nodeName !== 'H3' && p.nodeName !== 'BUTTON' && !/^(Your answer|Correct answer|You still|Your result|You need|Well done)/.test(node.nodeValue.trim())) return;
          var out = tr(node.nodeValue);
          if (out !== null && out !== node.nodeValue) { node._en = node.nodeValue; node.nodeValue = out; }
        }
      } else if (node._en !== undefined) { node.nodeValue = node._en; node._en = undefined; }
    });
    var tabs = { tabText: ['📄 Text & Images', '📄 النص والصور'], tabPdf: ['📖 Book Pages (PDF)', '📖 صفحات الكتاب PDF'] };
    Object.keys(tabs).forEach(function (id) { setText(document.getElementById(id), tabs[id][lang === 'ar' ? 1 : 0]); });
    var ph = { code: ['YOUR CODE', 'الكود الخاص بك'], adminCode: ['ADMIN CODE', 'كود المشرف'] };
    Object.keys(ph).forEach(function (id) { var el = document.getElementById(id); if (el) el.placeholder = ph[id][lang === 'ar' ? 1 : 0]; });
    var label = { rfsm: ['Smaller text', 'تصغير الخط'], rfsp: ['Larger text', 'تكبير الخط'] };
    Object.keys(label).forEach(function (id) { var el = document.getElementById(id); if (el) el.setAttribute('aria-label', label[id][lang === 'ar' ? 1 : 0]); });
    document.title = lang === 'ar' ? 'التمارين العلاجية — كليات بريدة' : 'Therapeutic Exercises — Buraydah Colleges';
    if (window.refreshThemeLabel) window.refreshThemeLabel();
    if (window.refreshHome) window.refreshHome();
    setTimeout(function () { busy = false; }, 0);
  };
  window.trText = function (s) { return getLang() === 'ar' ? t(s) : s; };
  window.getUiLang = getLang;
  window.toggleLang = function () { setLang(getLang() === 'ar' ? 'en' : 'ar'); window.applyLang(); };

  function watch() {
    if (observer || !window.MutationObserver) return;
    observer = new MutationObserver(function () {
      if (busy || getLang() !== 'ar') return;
      clearTimeout(timer);
      timer = setTimeout(window.applyLang, 40);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  function start() { window.applyLang(); watch(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
