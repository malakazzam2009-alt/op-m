/* ==========================================================
   app.js — shared shell: i18n, theme, navigation, storage
   ========================================================== */

const STORE = {
  lang: "sp_lang",
  theme: "sp_theme",
  result: "sp_result",
  quizzes: "sp_course_quizzes",
};

const UI = {
  brand: { en: "SkillPath", ar: "مسار المهارات" },
  nav_home: { en: "Home", ar: "الرئيسية" },
  nav_assessment: { en: "Assessment", ar: "الاختبار" },
  nav_results: { en: "Results", ar: "النتائج" },
  nav_courses: { en: "Courses", ar: "الكورسات" },
  nav_careers: { en: "Careers", ar: "الوظائف" },
  nav_support: { en: "Support", ar: "الدعم" },

  footer: {
    en: "SkillPath — discover your abilities, grow your skills, find your career path.",
    ar: "مسار المهارات — اكتشف قدراتك، طوّر مهاراتك، واعرف مسارك المهني.",
  },
  free_note: { en: "All listed courses are free.", ar: "كل الكورسات المعروضة مجانية." },

  /* Home */
  hero_pill: { en: "Free career discovery MVP", ar: "منصة مجانية لاكتشاف المسار المهني" },
  hero_title: {
    en: "Discover your abilities. Build real skills. Find your tech career.",
    ar: "اكتشف قدراتك، طوّر مهاراتك الحقيقية، واعرف مسارك المهني في التكنولوجيا.",
  },
  hero_sub: {
    en: "A 15-question assessment measures how you think, how you work and what you already know — then maps you to the tech fields, free courses and job paths that actually fit you.",
    ar: "اختبار من 15 سؤالًا يقيس طريقة تفكيرك وأسلوب عملك ومعرفتك التقنية، ثم يرشّح لك المجالات التقنية والكورسات المجانية والمسارات الوظيفية المناسبة لك فعلًا.",
  },
  cta_start: { en: "Start your assessment now", ar: "ابدأ اختبارك الآن" },
  cta_courses: { en: "Browse free courses", ar: "تصفح الكورسات المجانية" },

  feat_title: { en: "What you get", ar: "ماذا ستحصل عليه" },
  f1_t: { en: "A real skill profile", ar: "ملف مهارات حقيقي" },
  f1_d: { en: "Not one score — a breakdown across thinking skills, work skills and technical knowledge.", ar: "ليست درجة واحدة، بل تحليل لمهارات التفكير والمهارات العملية والمعرفة التقنية." },
  f2_t: { en: "Strengths & gaps", ar: "نقاط القوة والضعف" },
  f2_d: { en: "See clearly what you are good at and what to improve next — as guidance, never judgment.", ar: "اعرف بوضوح ما تجيده وما تحتاج لتطويره — توجيه وليس حكمًا عليك." },
  f3_t: { en: "Fields, courses, careers", ar: "مجالات وكورسات ووظائف" },
  f3_d: { en: "Matched tech fields, real free courses from trusted platforms, and career paths to aim for.", ar: "مجالات مناسبة، كورسات مجانية حقيقية من منصات موثوقة، ومسارات مهنية واضحة." },

  how_title: { en: "How it works", ar: "كيف يعمل الموقع" },
  s1_t: { en: "Take the assessment", ar: "خذ الاختبار" },
  s1_d: { en: "15 randomized questions: real scenarios plus beginner-friendly technical questions.", ar: "15 سؤالًا عشوائيًا: مواقف واقعية مع أسئلة تقنية مناسبة للمبتدئين." },
  s2_t: { en: "Read your profile", ar: "اقرأ ملفك" },
  s2_d: { en: "Get your level, your skill percentages, strengths and areas to improve.", ar: "احصل على مستواك ونِسب مهاراتك ونقاط قوتك وما تحتاج تطويره." },
  s3_t: { en: "Learn with free courses", ar: "تعلّم بكورسات مجانية" },
  s3_d: { en: "Open the recommended course on its official platform, then take the course quiz here.", ar: "افتح الكورس المقترح على منصته الرسمية ثم اختبر نفسك هنا." },
  s4_t: { en: "Explore careers", ar: "اكتشف الوظائف" },
  s4_d: { en: "See job paths that match your profile, with the skills each one requires.", ar: "اطّلع على المسارات الوظيفية المناسبة لك والمهارات المطلوبة لكل منها." },

  /* Assessment */
  assess_title: { en: "Skills & Abilities Assessment", ar: "اختبار المهارات والقدرات" },
  assess_sub: {
    en: "15 questions. There are no trick questions — pick the option closest to what you would really do. If you are unsure, choose “I don't know”.",
    ar: "15 سؤالًا. لا توجد أسئلة خادعة — اختر الأقرب لما ستفعله فعلًا. وإذا لم تكن متأكدًا اختر «لا أعرف».",
  },
  question_of: { en: "Question {n} of {t}", ar: "سؤال {n} من {t}" },
  next: { en: "Next", ar: "التالي" },
  prev: { en: "Back", ar: "السابق" },
  finish: { en: "See my results", ar: "اعرض نتيجتي" },
  dont_know: { en: "I don't know / I'm not sure", ar: "لا أعرف / لست متأكدًا" },

  /* Results */
  results_title: { en: "Your Skill Profile", ar: "ملف مهاراتك" },
  overall_score: { en: "Overall score", ar: "الدرجة الكلية" },
  overall_level: { en: "Overall level", ar: "المستوى العام" },
  strengths: { en: "Strengths", ar: "نقاط القوة" },
  improve: { en: "Areas to improve", ar: "مهارات تحتاج تطويرًا" },
  skill_profile: { en: "Skill breakdown", ar: "تفصيل المهارات" },
  feedback: { en: "Your feedback", ar: "ملاحظاتنا لك" },
  rec_fields: { en: "Recommended fields", ar: "المجالات المقترحة" },
  rec_courses: { en: "Recommended free courses", ar: "الكورسات المجانية المقترحة" },
  next_step: { en: "Your next step", ar: "خطوتك القادمة" },
  retake: { en: "Retake assessment", ar: "إعادة الاختبار" },
  see_careers: { en: "See matching careers", ar: "اعرض الوظائف المناسبة" },
  no_results: { en: "You haven't taken the assessment yet.", ar: "لم تأخذ الاختبار بعد." },
  no_results_d: { en: "Take the 15-question assessment to unlock your skill profile, courses and career matches.", ar: "خذ الاختبار المكوّن من 15 سؤالًا لتحصل على ملف مهاراتك والكورسات والوظائف المناسبة." },
  cat_cognitive: { en: "Thinking & cognitive skills", ar: "مهارات التفكير والقدرات العقلية" },
  cat_personal: { en: "Personal & work skills", ar: "المهارات الشخصية والعملية" },
  cat_technical: { en: "Digital & technical knowledge", ar: "المعرفة الرقمية والتقنية" },

  level_Beginner: { en: "Beginner", ar: "مبتدئ" },
  level_Elementary: { en: "Elementary", ar: "أساسي" },
  level_Intermediate: { en: "Intermediate", ar: "متوسط" },
  level_Advanced: { en: "Advanced", ar: "متقدم" },

  /* Courses */
  courses_title: { en: "Free courses", ar: "كورسات مجانية" },
  courses_sub: { en: "Real, free courses from trusted platforms. Recommended ones are matched to your profile.", ar: "كورسات حقيقية ومجانية من منصات موثوقة. المقترحة منها مبنية على ملف مهاراتك." },
  all_courses: { en: "All courses", ar: "كل الكورسات" },
  for_you: { en: "Recommended for you", ar: "مقترح لك" },
  why_rec: { en: "Why this course", ar: "لماذا هذا الكورس" },
  start_course: { en: "Start course (official site)", ar: "ابدأ الكورس (الموقع الرسمي)" },
  view_details: { en: "View details", ar: "عرض التفاصيل" },
  take_quiz: { en: "Take course quiz", ar: "اختبار الكورس" },
  platform: { en: "Platform", ar: "المنصة" },
  level: { en: "Level", ar: "المستوى" },
  duration: { en: "Duration", ar: "المدة" },
  skills_covered: { en: "Skills covered", ar: "المهارات المغطاة" },
  back_courses: { en: "Back to courses", ar: "رجوع للكورسات" },
  no_quiz: { en: "A quiz for this course is coming soon.", ar: "اختبار هذا الكورس قادم قريبًا." },

  /* Quiz */
  quiz_title: { en: "Course quiz", ar: "اختبار الكورس" },
  quiz_intro: { en: "Take this quiz after finishing the course to check what you learned.", ar: "خذ هذا الاختبار بعد إنهاء الكورس لتتأكد مما تعلمته." },
  your_score: { en: "Your score", ar: "نتيجتك" },
  retry_quiz: { en: "Retry quiz", ar: "إعادة الاختبار" },
  quiz_pass: { en: "Excellent — you have a solid understanding of this topic. You're ready for the next level.", ar: "ممتاز! لديك فهم جيد للموضوع، وأنت جاهز للمستوى التالي." },
  quiz_mid: { en: "Good start. Review the parts you missed, then try again before moving on.", ar: "بداية جيدة. راجع النقاط التي أخطأت فيها ثم أعد المحاولة قبل الانتقال للتالي." },
  quiz_low: { en: "You need to review the core concepts of this course before the next step. That's completely normal.", ar: "تحتاج إلى مراجعة المفاهيم الأساسية للكورس قبل الخطوة التالية، وهذا أمر طبيعي تمامًا." },
  completed: { en: "Completed", ar: "مكتمل" },

  /* Careers */
  careers_title: { en: "Career paths", ar: "المسارات المهنية" },
  careers_sub: { en: "Roles you can grow into. Matched ones are based on your skill profile.", ar: "وظائف يمكنك الوصول إليها. المطابَقة منها مبنية على ملف مهاراتك." },
  match: { en: "Match", ar: "التطابق" },
  required_skills: { en: "Required skills", ar: "المهارات المطلوبة" },
  next_steps: { en: "Next steps", ar: "الخطوات التالية" },
  related_courses: { en: "Courses to get there", ar: "كورسات توصلك لها" },
  job_note: {
    en: "We don't publish live job posts in this MVP. Search these role titles on Wuzzuf, LinkedIn or Indeed to see real openings.",
    ar: "لا نعرض إعلانات وظائف مباشرة في هذه النسخة. ابحث عن مسميات هذه الوظائف على Wuzzuf أو LinkedIn أو Indeed لرؤية الفرص الحقيقية.",
  },

  /* Support */
  support_title: { en: "Support", ar: "الدعم" },
  support_sub: { en: "Have a problem or an idea? Tell us.", ar: "لديك مشكلة أو اقتراح؟ أخبرنا." },
  name: { en: "Name", ar: "الاسم" },
  email: { en: "Email", ar: "البريد الإلكتروني" },
  message: { en: "Message / Problem", ar: "الرسالة / المشكلة" },
  send: { en: "Send message", ar: "إرسال الرسالة" },
  sent: {
    en: "Thank you for contacting us. We received your message and will work on it as soon as possible.",
    ar: "شكرًا لتواصلك معنا. لقد استلمنا رسالتك وسنعمل على حل المشكلة في أقرب وقت ممكن.",
  },
};

/* ---------- language + theme ---------- */
function getLang() { return localStorage.getItem(STORE.lang) || "ar"; }
function setLang(l) { localStorage.setItem(STORE.lang, l); location.reload(); }
function getTheme() { return localStorage.getItem(STORE.theme) || "light"; }
function setTheme(t) { localStorage.setItem(STORE.theme, t); applyTheme(); }
function applyTheme() { document.documentElement.setAttribute("data-theme", getTheme()); }

const L = () => getLang();
function t(key) {
  const e = UI[key];
  return e ? e[L()] : key;
}
/** pick localized value from {en, ar} or plain string */
function tx(v) {
  if (v == null) return "";
  return typeof v === "string" ? v : (v[L()] ?? v.en);
}

/* ---------- storage helpers ---------- */
function saveResult(r) { localStorage.setItem(STORE.result, JSON.stringify(r)); }
function loadResult() {
  try { return JSON.parse(localStorage.getItem(STORE.result) || "null"); } catch { return null; }
}
function saveQuizResult(courseId, data) {
  const all = loadQuizResults();
  all[courseId] = data;
  localStorage.setItem(STORE.quizzes, JSON.stringify(all));
}
function loadQuizResults() {
  try { return JSON.parse(localStorage.getItem(STORE.quizzes) || "{}"); } catch { return {}; }
}

/* ---------- utils ---------- */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function qs(name) { return new URLSearchParams(location.search).get(name); }
function pct(n) { return Math.round(n) + "%"; }

/* ---------- shell rendering ---------- */
const NAV = [
  ["index.html", "nav_home"],
  ["assessment.html", "nav_assessment"],
  ["results.html", "nav_results"],
  ["courses.html", "nav_courses"],
  ["careers.html", "nav_careers"],
  ["support.html", "nav_support"],
];

function renderShell(activePage) {
  const lang = L();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  applyTheme();

  const header = document.getElementById("app-header");
  if (header) {
    header.innerHTML = `
      <div class="container header-inner">
        <a class="logo" href="index.html">
          <span class="logo-mark">SP</span><span>${t("brand")}</span>
        </a>
        <nav class="nav" id="main-nav">
          ${NAV.map(([href, key]) =>
            `<a href="${href}" class="${href === activePage ? "active" : ""}">${t(key)}</a>`).join("")}
        </nav>
        <div class="header-tools">
          <button class="icon-btn" id="lang-btn" type="button">${lang === "ar" ? "EN" : "ع"}</button>
          <button class="icon-btn" id="theme-btn" type="button">${getTheme() === "light" ? "🌙" : "☀️"}</button>
          <button class="icon-btn menu-toggle" id="menu-btn" type="button">☰</button>
        </div>
      </div>`;
    header.querySelector("#lang-btn").onclick = () => setLang(lang === "ar" ? "en" : "ar");
    header.querySelector("#theme-btn").onclick = () => {
      setTheme(getTheme() === "light" ? "dark" : "light");
      header.querySelector("#theme-btn").textContent = getTheme() === "light" ? "🌙" : "☀️";
    };
    header.querySelector("#menu-btn").onclick = () =>
      header.querySelector("#main-nav").classList.toggle("open");
  }

  const footer = document.getElementById("app-footer");
  if (footer) {
    footer.innerHTML = `<div class="container footer-inner">
      <span>${t("footer")}</span><span>© ${new Date().getFullYear()} ${t("brand")}</span>
    </div>`;
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    document.title = t(el.getAttribute("data-i18n-title")) + " · " + t("brand");
  });
}
