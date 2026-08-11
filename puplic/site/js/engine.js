/* ==========================================================
   engine.js — scoring, skill profile, field & course matching
   ========================================================== */

const CATEGORY_KEYS = { Cognitive: "cat_cognitive", Personal: "cat_personal", Technical: "cat_technical" };

/* Tech fields and the skills that matter for each (weights) */
const FIELDS = [
  { id: "software", name: { en: "Software Development", ar: "تطوير البرمجيات" },
    desc: { en: "Building applications and systems with code.", ar: "بناء التطبيقات والأنظمة باستخدام البرمجة." },
    weights: { "Logical Thinking": 3, "Problem Solving": 3, "Computational Thinking": 2, "Programming Basics": 2, "Attention to Detail": 1.5, "Learning Ability": 1 } },
  { id: "web", name: { en: "Web Development", ar: "تطوير الويب" },
    desc: { en: "Creating the websites and interfaces people use daily.", ar: "بناء المواقع والواجهات التي يستخدمها الناس يوميًا." },
    weights: { "Web Development Basics": 3, "Problem Solving": 2, "Creativity": 2, "Attention to Detail": 2, "Programming Basics": 2, "Learning Ability": 1 } },
  { id: "data", name: { en: "Data Analysis", ar: "تحليل البيانات" },
    desc: { en: "Turning raw data into decisions and insights.", ar: "تحويل البيانات الخام إلى قرارات ورؤى واضحة." },
    weights: { "Analytical Thinking": 3, "Mathematics": 2.5, "Database Basics": 2, "Critical Thinking": 2, "Problem Solving": 1.5, "Attention to Detail": 1.5 } },
  { id: "ml", name: { en: "Data Science & Machine Learning", ar: "علم البيانات وتعلّم الآلة" },
    desc: { en: "Using data and models to predict and automate.", ar: "استخدام البيانات والنماذج للتنبؤ والأتمتة." },
    weights: { "Analytical Thinking": 3, "Mathematics": 3, "AI / ML Awareness": 2.5, "Programming Basics": 2, "Problem Solving": 2, "Critical Thinking": 1.5 } },
  { id: "cyber", name: { en: "Cybersecurity", ar: "الأمن السيبراني" },
    desc: { en: "Protecting systems, data and people from attacks.", ar: "حماية الأنظمة والبيانات والأشخاص من الهجمات." },
    weights: { "Cybersecurity Awareness": 3, "Attention to Detail": 3, "Critical Thinking": 2, "Cloud / Networking Basics": 2, "Logical Thinking": 1.5, "Decision Making": 1 } },
  { id: "qa", name: { en: "QA / Software Testing", ar: "اختبار البرمجيات (QA)" },
    desc: { en: "Finding problems before users do.", ar: "اكتشاف المشكلات قبل أن يصل إليها المستخدم." },
    weights: { "Attention to Detail": 3, "Pattern Recognition": 2.5, "Logical Thinking": 2, "Communication": 1.5, "Problem Solving": 1.5, "Programming Basics": 1 } },
  { id: "uiux", name: { en: "UI / UX Design", ar: "تصميم واجهات وتجربة المستخدم" },
    desc: { en: "Designing products that feel simple and clear.", ar: "تصميم منتجات تبدو بسيطة وواضحة للمستخدم." },
    weights: { "Creativity": 3, "Communication": 2, "Attention to Detail": 2, "Critical Thinking": 1.5, "Problem Solving": 1.5, "Web Development Basics": 1 } },
  { id: "product", name: { en: "Product & Project Management", ar: "إدارة المنتجات والمشاريع" },
    desc: { en: "Deciding what to build and keeping the team aligned.", ar: "تحديد ما يجب بناؤه والحفاظ على تنسيق الفريق." },
    weights: { "Communication": 3, "Prioritization": 3, "Teamwork": 2.5, "Decision Making": 2, "Time Management": 2, "Technology Awareness": 1.5 } },
  { id: "cloud", name: { en: "Cloud & Networking", ar: "الحوسبة السحابية والشبكات" },
    desc: { en: "Running and connecting the infrastructure behind apps.", ar: "تشغيل وربط البنية التحتية التي تعمل عليها التطبيقات." },
    weights: { "Cloud / Networking Basics": 3, "Logical Thinking": 2, "Problem Solving": 2, "Attention to Detail": 1.5, "Technology Awareness": 1.5 } },
  { id: "support", name: { en: "Technical Support", ar: "الدعم الفني" },
    desc: { en: "Helping users solve real technical problems.", ar: "مساعدة المستخدمين على حل مشكلاتهم التقنية." },
    weights: { "Communication": 3, "Digital Literacy": 2.5, "Problem Solving": 2, "Teamwork": 2, "Adaptability": 1.5, "Technology Awareness": 1.5 } },
];

/**
 * Score an assessment.
 * answers: array of { questionId, weight, skill, category, unknown }
 */
function scoreAssessment(records) {
  const skillAgg = {}, catAgg = {};
  records.forEach((r) => {
    (skillAgg[r.skill] = skillAgg[r.skill] || { sum: 0, n: 0 }).sum += r.weight;
    skillAgg[r.skill].n += 1;
    (catAgg[r.category] = catAgg[r.category] || { sum: 0, n: 0 }).sum += r.weight;
    catAgg[r.category].n += 1;
  });

  // A single question can't prove 0% or 100%: map onto a 40–95 band.
  const toPct = (avg) => Math.round(40 + avg * 55);

  const skills = Object.keys(skillAgg).map((s) => ({
    skill: s, score: toPct(skillAgg[s].sum / skillAgg[s].n), asked: skillAgg[s].n,
  })).sort((a, b) => b.score - a.score);

  const categories = Object.keys(catAgg).map((c) => ({
    category: c, score: toPct(catAgg[c].sum / catAgg[c].n),
  }));

  const rawTotal = records.reduce((a, r) => a + r.weight, 0);
  const overall = Math.round((rawTotal / records.length) * 100);

  // Level uses the overall score AND category balance, not the total alone.
  const catScores = categories.map((c) => c.score);
  const weakestCat = Math.min(...catScores);
  let level = "Beginner";
  if (overall >= 75 && weakestCat >= 60) level = "Advanced";
  else if (overall >= 60 && weakestCat >= 50) level = "Intermediate";
  else if (overall >= 40) level = "Elementary";

  const strengths = skills.filter((s) => s.score >= 70).slice(0, 5);
  const weaknesses = skills.slice().sort((a, b) => a.score - b.score).filter((s) => s.score < 65).slice(0, 5);

  const fields = rankFields(skills);

  return {
    date: new Date().toISOString(),
    overall, level, skills, categories,
    strengths: strengths.length ? strengths : skills.slice(0, 3),
    weaknesses: weaknesses.length ? weaknesses : skills.slice(-3).reverse(),
    fields,
  };
}

/** Rank tech fields by how well the user's skills fit their weights. */
function rankFields(skills) {
  const map = {};
  skills.forEach((s) => (map[s.skill] = s.score));
  const overallAvg = skills.reduce((a, s) => a + s.score, 0) / skills.length;

  return FIELDS.map((f) => {
    let num = 0, den = 0;
    Object.entries(f.weights).forEach(([skill, w]) => {
      const val = map[skill] != null ? map[skill] : overallAvg * 0.9; // unmeasured skill = soft default
      num += val * w;
      den += w;
    });
    return { ...f, match: Math.round(num / den) };
  }).sort((a, b) => b.match - a.match);
}

/** Encouraging, specific feedback text. */
function buildFeedback(result) {
  const lang = L();
  const top = result.strengths.slice(0, 2).map((s) => s.skill);
  const gap = result.weaknesses.slice(0, 2).map((s) => s.skill);
  const fields = result.fields.slice(0, 2).map((f) => tx(f.name));

  if (lang === "ar") {
    return `نتيجتك تُظهر قوة واضحة في ${top.join(" و")}، وهذه قدرات مطلوبة فعلًا في مجالات مثل ${fields.join(" و")}. ` +
      `في نفس الوقت، تطوير ${gap.join(" و")} سيرفع فرصك بشكل ملحوظ. ` +
      `مستواك الحالي «${t("level_" + result.level)}» ليس حكمًا نهائيًا عليك، بل نقطة بداية واضحة: ابدأ بكورس واحد من المقترحات، ثم أعد الاختبار بعد أسبوعين لترى تقدمك.`;
  }
  return `Your results show real strength in ${top.join(" and ")}, which matters directly in fields like ${fields.join(" and ")}. ` +
    `At the same time, improving ${gap.join(" and ")} will noticeably raise your chances. ` +
    `Your current level "${t("level_" + result.level)}" is a starting point, not a verdict: start with one recommended course, then retake the assessment in two weeks to see your progress.`;
}

/** Recommend courses from the shared COURSES list for a result. */
function recommendCourses(result, limit = 6) {
  const weak = result.weaknesses.map((w) => w.skill);
  const strong = result.strengths.map((s) => s.skill);
  const topFields = result.fields.slice(0, 3).map((f) => f.id);
  const levelOrder = { Beginner: 0, Elementary: 1, Intermediate: 2, Advanced: 3 };
  const userLevel = levelOrder[result.level];

  return COURSES.map((c) => {
    let s = 0;
    if (topFields.includes(c.field)) s += 40 - topFields.indexOf(c.field) * 8;
    c.skills.forEach((sk) => {
      if (weak.includes(sk)) s += 14;
      else if (strong.includes(sk)) s += 5;
    });
    const diff = Math.abs(levelOrder[c.level] - userLevel);
    s += diff === 0 ? 12 : diff === 1 ? 6 : 0;
    return { ...c, matchScore: s };
  }).sort((a, b) => b.matchScore - a.matchScore).slice(0, limit);
}

/** Why a course is recommended, personalised. */
function courseReason(course, result) {
  if (!result) return tx(course.recommendationReason);
  const weak = result.weaknesses.map((w) => w.skill);
  const hit = course.skills.find((sk) => weak.includes(sk));
  const field = result.fields.slice(0, 3).find((f) => f.id === course.field);
  const parts = [];
  if (field) parts.push(L() === "ar" ? `يخدم مجال ${tx(field.name)} المقترح لك` : `Supports your recommended field: ${tx(field.name)}`);
  if (hit) parts.push(L() === "ar" ? `ويقوّي مهارة تحتاج تطويرًا: ${hit}` : `and strengthens a gap skill: ${hit}`);
  if (!parts.length) return tx(course.recommendationReason);
  return parts.join(" ");
}

/** Rank careers for a result. */
function recommendCareers(result) {
  const map = {};
  (result ? result.skills : []).forEach((s) => (map[s.skill] = s.score));
  const fieldRank = {};
  (result ? result.fields : []).forEach((f, i) => (fieldRank[f.id] = i));

  return CAREERS.map((c) => {
    if (!result) return { ...c, match: null };
    const known = c.requiredSkills.filter((s) => map[s] != null);
    const skillAvg = known.length
      ? known.reduce((a, s) => a + map[s], 0) / known.length
      : result.overall;
    const fieldBonus = fieldRank[c.field] != null ? Math.max(0, 12 - fieldRank[c.field] * 3) : 0;
    return { ...c, match: Math.min(99, Math.round(skillAvg * 0.9 + fieldBonus)) };
  }).sort((a, b) => (b.match || 0) - (a.match || 0));
}
