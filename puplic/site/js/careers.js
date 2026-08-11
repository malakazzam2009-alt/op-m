/* ==========================================================
   careers.js — career paths (no invented job postings)
   ========================================================== */

const CAREERS = [
  { id: "frontend", field: "web",
    title: { en: "Front-End Developer", ar: "مطوّر واجهات أمامية" },
    description: { en: "Builds the interfaces users interact with, using HTML, CSS and JavaScript.", ar: "يبني الواجهات التي يتفاعل معها المستخدم باستخدام HTML وCSS وجافاسكريبت." },
    requiredSkills: ["Web Development Basics", "Programming Basics", "Attention to Detail", "Creativity", "Problem Solving"],
    recommendedCourses: ["fcc-responsive-web", "fcc-js", "ms-git"],
    nextSteps: { en: "Build 3 responsive projects, publish them on GitHub, then apply to junior roles.", ar: "ابنِ 3 مشاريع متجاوبة وانشرها على GitHub ثم تقدّم لوظائف Junior." } },

  { id: "python-dev", field: "software",
    title: { en: "Python Developer", ar: "مطوّر بايثون" },
    description: { en: "Writes back-end logic, automation and data tooling in Python.", ar: "يكتب منطق الخادم والأتمتة وأدوات البيانات بلغة بايثون." },
    requiredSkills: ["Programming Basics", "Computational Thinking", "Logical Thinking", "Problem Solving", "Database Basics"],
    recommendedCourses: ["cisco-python1", "fcc-relational-db", "ms-git"],
    nextSteps: { en: "Learn a framework (Django or FastAPI) and ship one API with a database.", ar: "تعلّم إطار عمل (Django أو FastAPI) وأنشئ API واحدًا متصلًا بقاعدة بيانات." } },

  { id: "data-analyst", field: "data",
    title: { en: "Data Analyst", ar: "محلل بيانات" },
    description: { en: "Turns data into clear answers and dashboards that drive decisions.", ar: "يحوّل البيانات إلى إجابات واضحة ولوحات معلومات تدعم القرار." },
    requiredSkills: ["Analytical Thinking", "Mathematics", "Database Basics", "Critical Thinking", "Communication"],
    recommendedCourses: ["kaggle-python", "fcc-data-analysis", "fcc-relational-db"],
    nextSteps: { en: "Analyse a public dataset end-to-end and publish the report.", ar: "حلّل مجموعة بيانات عامة من البداية للنهاية وانشر التقرير." } },

  { id: "ml-engineer", field: "ml",
    title: { en: "Machine Learning Engineer", ar: "مهندس تعلّم آلة" },
    description: { en: "Builds and deploys models that learn from data to predict or automate.", ar: "يبني وينشر نماذج تتعلم من البيانات للتنبؤ أو الأتمتة." },
    requiredSkills: ["AI / ML Awareness", "Mathematics", "Analytical Thinking", "Programming Basics", "Problem Solving"],
    recommendedCourses: ["kaggle-python", "kaggle-ml", "fcc-data-analysis"],
    nextSteps: { en: "Train two models on real datasets, then learn how to serve one through an API.", ar: "درّب نموذجين على بيانات حقيقية ثم تعلّم كيفية نشر أحدهما عبر API." } },

  { id: "cyber-analyst", field: "cyber",
    title: { en: "Cybersecurity Analyst", ar: "محلل أمن سيبراني" },
    description: { en: "Monitors systems, investigates incidents and protects data from attacks.", ar: "يراقب الأنظمة ويحقق في الحوادث ويحمي البيانات من الهجمات." },
    requiredSkills: ["Cybersecurity Awareness", "Attention to Detail", "Critical Thinking", "Cloud / Networking Basics", "Decision Making"],
    recommendedCourses: ["cisco-cyber-intro", "cisco-networking-basics", "ms-azure-fundamentals"],
    nextSteps: { en: "Follow networking with a security fundamentals track and practise on free labs.", ar: "أكمل الشبكات بمسار أساسيات الأمن وتمرّن في معامل مجانية." } },

  { id: "qa-engineer", field: "qa",
    title: { en: "QA Engineer", ar: "مهندس اختبار برمجيات" },
    description: { en: "Designs test cases and catches defects before users do.", ar: "يصمم حالات الاختبار ويكتشف العيوب قبل أن يصل إليها المستخدم." },
    requiredSkills: ["Attention to Detail", "Pattern Recognition", "Logical Thinking", "Communication", "Programming Basics"],
    recommendedCourses: ["tau-testing", "fcc-js", "ms-git"],
    nextSteps: { en: "Write a full manual test plan for an app, then automate part of it.", ar: "اكتب خطة اختبار يدوية كاملة لتطبيق ثم أتمِت جزءًا منها." } },

  { id: "uiux", field: "uiux",
    title: { en: "UI/UX Designer", ar: "مصمم واجهات وتجربة مستخدم" },
    description: { en: "Researches users and designs clear, usable product interfaces.", ar: "يدرس المستخدمين ويصمم واجهات واضحة وسهلة الاستخدام." },
    requiredSkills: ["Creativity", "Communication", "Critical Thinking", "Attention to Detail"],
    recommendedCourses: ["oc-ux", "fcc-responsive-web"],
    nextSteps: { en: "Redesign one existing app screen and document the reasoning in a case study.", ar: "أعد تصميم شاشة من تطبيق قائم ووثّق أسبابك في دراسة حالة." } },

  { id: "cloud-engineer", field: "cloud",
    title: { en: "Cloud Engineer", ar: "مهندس حوسبة سحابية" },
    description: { en: "Deploys and maintains applications and infrastructure in the cloud.", ar: "ينشر ويصون التطبيقات والبنية التحتية على السحابة." },
    requiredSkills: ["Cloud / Networking Basics", "Logical Thinking", "Problem Solving", "Technology Awareness"],
    recommendedCourses: ["ms-azure-fundamentals", "cisco-networking-basics", "ms-git"],
    nextSteps: { en: "Deploy a small app to a cloud provider and add monitoring.", ar: "انشر تطبيقًا صغيرًا على مزوّد سحابي وأضف له مراقبة." } },

  { id: "support", field: "support",
    title: { en: "Technical Support Specialist", ar: "أخصائي دعم فني" },
    description: { en: "Solves users' technical problems and is a very common first tech job.", ar: "يحل مشكلات المستخدمين التقنية، وهي من أكثر الوظائف التقنية شيوعًا كبداية." },
    requiredSkills: ["Communication", "Digital Literacy", "Problem Solving", "Teamwork", "Adaptability"],
    recommendedCourses: ["hp-life", "cisco-networking-basics", "ms-azure-fundamentals"],
    nextSteps: { en: "Learn ticketing basics and one operating system deeply.", ar: "تعلّم أساسيات أنظمة التذاكر وأتقن نظام تشغيل واحدًا بعمق." } },

  { id: "product", field: "product",
    title: { en: "Product / Project Coordinator", ar: "منسّق منتجات ومشاريع" },
    description: { en: "Keeps scope, priorities and communication clear between people and teams.", ar: "يحافظ على وضوح النطاق والأولويات والتواصل بين الأشخاص والفرق." },
    requiredSkills: ["Communication", "Prioritization", "Teamwork", "Time Management", "Decision Making", "Technology Awareness"],
    recommendedCourses: ["hp-life", "ms-git"],
    nextSteps: { en: "Coordinate one small real project end-to-end and document the process.", ar: "نسّق مشروعًا صغيرًا حقيقيًا من البداية للنهاية ووثّق العملية." } },
];

function getCareer(id) { return CAREERS.find((c) => c.id === id); }
