/* ==========================================================
   questions.js — Assessment question bank (bilingual)
   Each question:
     id, category, skill, difficulty, question {en,ar},
     answers: [{ text:{en,ar}, weight }]  weight = 0..1 (1 = best answer)
     correctAnswer = index of the best answer (weight 1)
   A "I don't know" option is added automatically at runtime (weight 0).
   ========================================================== */

function q(id, category, skill, difficulty, question, answers) {
  const list = answers.map(([en, ar, weight]) => ({ text: { en, ar }, weight }));
  return {
    id, category, skill, difficulty, question,
    answers: list,
    correctAnswer: list.findIndex((a) => a.weight === 1),
  };
}

const QUESTION_BANK = [
  /* ---------------- COGNITIVE ---------------- */
  q(1, "Cognitive", "Logical Thinking", "Easy",
    { en: "All members of the backend team know SQL. Sara is a member of the backend team. What can you conclude for certain?",
      ar: "كل أعضاء فريق الـBackend يعرفون SQL. وسارة عضوة في فريق الـBackend. ما الاستنتاج المؤكد؟" },
    [["Sara knows SQL", "سارة تعرف SQL", 1],
     ["Sara only knows SQL", "سارة لا تعرف سوى SQL", 0],
     ["Anyone who knows SQL is on the backend team", "أي شخص يعرف SQL هو في فريق الـBackend", 0],
     ["Nothing can be concluded", "لا يمكن استنتاج أي شيء", 0.2]]),

  q(2, "Cognitive", "Logical Thinking", "Medium",
    { en: "A page loads only when the user is logged in AND has a paid plan. A logged-in user sees an error. What is certain?",
      ar: "الصفحة تفتح فقط إذا كان المستخدم مسجّل الدخول ولديه اشتراك مدفوع. مستخدم مسجّل الدخول ظهر له خطأ. ما المؤكد؟" },
    [["He does not have a paid plan", "ليس لديه اشتراك مدفوع", 1],
     ["He is not really logged in", "هو غير مسجّل الدخول فعلًا", 0.2],
     ["The page is broken for everyone", "الصفحة معطلة لكل المستخدمين", 0],
     ["He needs to clear his cache", "يحتاج إلى مسح الكاش", 0.1]]),

  q(3, "Cognitive", "Logical Thinking", "Hard",
    { en: "If “no error means the test passed”, and a test did NOT pass, what follows?",
      ar: "إذا كان «عدم وجود خطأ يعني نجاح الاختبار»، واختبار لم ينجح، فماذا يعني ذلك؟" },
    [["There was an error", "إذًا كان هناك خطأ", 1],
     ["The test was not run", "الاختبار لم يتم تشغيله", 0.2],
     ["Errors have nothing to do with tests", "الأخطاء لا علاقة لها بالاختبارات", 0],
     ["The test always fails", "الاختبار يفشل دائمًا", 0]]),

  q(4, "Cognitive", "Problem Solving", "Medium",
    { en: "You've tried to fix a bug several times and failed. What is the best next step?",
      ar: "حاولت حل مشكلة في مشروعك أكثر من مرة ولم تنجح. ما أفضل خطوة تالية؟" },
    [["Break the problem into smaller parts and test each part to isolate the cause",
      "قسّم المشكلة إلى أجزاء أصغر واختبر كل جزء لتحديد سبب المشكلة", 1],
     ["Rewrite the whole feature from scratch", "أعد كتابة الميزة بالكامل من الصفر", 0.3],
     ["Keep trying the same fix until it works", "استمر في تجربة نفس الحل حتى ينجح", 0],
     ["Leave it and move to another task permanently", "اتركها نهائيًا وانتقل لمهمة أخرى", 0.1]]),

  q(5, "Cognitive", "Problem Solving", "Easy",
    { en: "A form works on your machine but fails for a user. What do you do first?",
      ar: "نموذج يعمل على جهازك لكنه يفشل عند مستخدم. ما أول ما تفعله؟" },
    [["Ask for the exact steps and the error message to reproduce it",
      "اطلب الخطوات الدقيقة ورسالة الخطأ لتعيد إنتاج المشكلة", 1],
     ["Tell the user to try again later", "أخبر المستخدم أن يحاول لاحقًا", 0],
     ["Change random settings until it works", "غيّر إعدادات عشوائية حتى يعمل", 0],
     ["Assume the user made a mistake", "افترض أن المستخدم أخطأ", 0.1]]),

  q(6, "Cognitive", "Analytical Thinking", "Medium",
    { en: "Sales dropped 30% last month. Which analysis gives the most useful answer?",
      ar: "انخفضت المبيعات 30% الشهر الماضي. أي تحليل يعطي أفضل إجابة مفيدة؟" },
    [["Compare the drop by segment, channel and week to find where exactly it happened",
      "قارن الانخفاض حسب الشريحة والقناة والأسبوع لتعرف أين حدث بالضبط", 1],
     ["Look only at the total number", "انظر إلى الرقم الإجمالي فقط", 0],
     ["Assume the market is bad", "افترض أن السوق سيئ", 0],
     ["Ask the team for their opinions and stop there", "اسأل الفريق عن آرائهم واكتفِ بذلك", 0.3]]),

  q(7, "Cognitive", "Analytical Thinking", "Hard",
    { en: "A report shows that users who use feature X stay longer. What is the safest conclusion?",
      ar: "تقرير يوضح أن مستخدمي الميزة X يبقون فترة أطول. ما الاستنتاج الأكثر أمانًا؟" },
    [["There is a correlation; causation needs a controlled comparison",
      "هناك ارتباط فقط؛ إثبات السببية يحتاج مقارنة مضبوطة", 1],
     ["Feature X causes users to stay", "الميزة X هي سبب بقاء المستخدمين", 0.2],
     ["We should force everyone to use feature X", "يجب إجبار الجميع على استخدام الميزة X", 0],
     ["The data is wrong", "البيانات خاطئة", 0]]),

  q(8, "Cognitive", "Critical Thinking", "Easy",
    { en: "You find information online but you're not sure it's true. What do you do before relying on it?",
      ar: "وجدت معلومة على الإنترنت ولست متأكدًا من صحتها. ماذا تفعل قبل الاعتماد عليها؟" },
    [["Check the original source and confirm it with another trusted source",
      "تحقق من المصدر الأصلي وأكّدها من مصدر موثوق آخر", 1],
     ["Trust it because many people shared it", "تثق بها لأن كثيرين شاركوها", 0],
     ["Trust it if the website looks professional", "تثق بها لأن الموقع يبدو احترافيًا", 0.2],
     ["Ignore the information completely", "تتجاهل المعلومة تمامًا", 0.1]]),

  q(9, "Cognitive", "Critical Thinking", "Medium",
    { en: "A tool's landing page says “10x faster than everything else”. What is the right reaction?",
      ar: "صفحة أداة تقول «أسرع 10 مرات من كل المنافسين». ما رد الفعل الصحيح؟" },
    [["Ask what was measured, in which conditions, and compare yourself",
      "اسأل: ما الذي تم قياسه وفي أي ظروف، ثم قارن بنفسك", 1],
     ["Believe it, it's on the official page", "صدّقها لأنها على الموقع الرسمي", 0],
     ["Reject the tool immediately", "ارفض الأداة فورًا", 0.2],
     ["Choose it if it has a nice design", "اخترها إذا كان تصميمها جميلًا", 0]]),

  q(10, "Cognitive", "Pattern Recognition", "Easy",
    { en: "Complete the sequence: 2, 4, 8, 16, ...",
      ar: "أكمل المتتابعة: 2، 4، 8، 16، ..." },
    [["32", "32", 1], ["24", "24", 0], ["20", "20", 0], ["64", "64", 0.2]]),

  q(11, "Cognitive", "Pattern Recognition", "Medium",
    { en: "Complete the sequence: 1, 4, 9, 16, 25, ...",
      ar: "أكمل المتتابعة: 1، 4، 9، 16، 25، ..." },
    [["36", "36", 1], ["30", "30", 0], ["35", "35", 0], ["49", "49", 0.2]]),

  q(12, "Cognitive", "Pattern Recognition", "Hard",
    { en: "A crash happens every day around 12:00 and again around 18:00 only on weekdays. What is the most likely cause?",
      ar: "يحدث تعطل يوميًا حوالي 12:00 و18:00 في أيام العمل فقط. ما السبب الأرجح؟" },
    [["Something scheduled or load-related that repeats at those times",
      "شيء مجدول أو مرتبط بالضغط يتكرر في هذه الأوقات", 1],
     ["Random hardware failure", "عطل عشوائي في العتاد", 0.1],
     ["Bad internet from users", "إنترنت سيئ عند المستخدمين", 0],
     ["A typo in the code", "خطأ إملائي في الكود", 0]]),

  q(13, "Cognitive", "Attention to Detail", "Easy",
    { en: "Which email address is written correctly?",
      ar: "أي بريد إلكتروني مكتوب بشكل صحيح؟" },
    [["ahmed.hassan@company.com", "ahmed.hassan@company.com", 1],
     ["ahmed.hassan@@company.com", "ahmed.hassan@@company.com", 0],
     ["ahmed hassan@company.com", "ahmed hassan@company.com", 0],
     ["ahmed.hassan@company,com", "ahmed.hassan@company,com", 0]]),

  q(14, "Cognitive", "Attention to Detail", "Medium",
    { en: "Two records must be identical: “ID-4471-B” and “ID-4471-8”. What is true?",
      ar: "سجلان يجب أن يكونا متطابقين: «ID-4471-B» و«ID-4471-8». ما الصحيح؟" },
    [["They differ in the last character (B vs 8)", "يختلفان في آخر حرف (B مقابل 8)", 1],
     ["They are identical", "هما متطابقان", 0],
     ["They differ in the number 4471", "يختلفان في الرقم 4471", 0],
     ["They differ in length", "يختلفان في الطول", 0]]),

  q(15, "Cognitive", "Decision Making", "Medium",
    { en: "You must ship tomorrow but one feature is unstable. Best decision?",
      ar: "يجب التسليم غدًا لكن إحدى الميزات غير مستقرة. ما أفضل قرار؟" },
    [["Ship without that feature, note it clearly, and finish it in the next release",
      "سلّم بدون تلك الميزة مع توضيح ذلك، وأكملها في الإصدار التالي", 1],
     ["Ship it anyway and hope nobody notices", "سلّمها كما هي وتمنَّ ألا يلاحظ أحد", 0],
     ["Delay the whole release with no plan", "أجّل الإصدار كله بدون خطة", 0.3],
     ["Remove the feature silently forever", "احذف الميزة نهائيًا بدون إخبار أحد", 0.1]]),

  q(16, "Cognitive", "Decision Making", "Hard",
    { en: "Two solutions: one fast but hard to maintain, one slower to build but clean. The product is a long-term core system. What do you choose?",
      ar: "حلّان: سريع لكنه صعب الصيانة، وآخر أبطأ في التنفيذ لكنه نظيف. المنتج نظام أساسي طويل المدى. ماذا تختار؟" },
    [["The clean one, because long-term maintenance cost outweighs short-term speed",
      "الحل النظيف، لأن تكلفة الصيانة طويلة المدى أكبر من مكسب السرعة الآن", 1],
     ["The fast one always", "الحل السريع دائمًا", 0.2],
     ["Whichever the newest team member prefers", "ما يفضّله أحدث عضو في الفريق", 0],
     ["Build both", "نفّذ الحلّين معًا", 0.1]]),

  /* ---------------- PERSONAL ---------------- */
  q(17, "Personal", "Communication", "Medium",
    { en: "You must explain a technical delay to a non-technical manager. What do you say?",
      ar: "عليك شرح تأخير تقني لمدير غير تقني. ماذا تقول؟" },
    [["Explain the impact, the new date and the options — in simple language",
      "تشرح التأثير والموعد الجديد والخيارات المتاحة بلغة بسيطة", 1],
     ["Send the full technical error log", "ترسل سجل الأخطاء التقني كاملًا", 0.2],
     ["Say “it's complicated”", "تقول «الموضوع معقد»", 0],
     ["Say nothing until it's fixed", "لا تقول شيئًا حتى تُحل المشكلة", 0]]),

  q(18, "Personal", "Communication", "Easy",
    { en: "A colleague misunderstood your message twice. What's the best action?",
      ar: "زميل أساء فهم رسالتك مرتين. ما أفضل تصرف؟" },
    [["Rephrase it with a concrete example and confirm the understanding",
      "أعد صياغتها بمثال ملموس وتأكد من أنه فهمها", 1],
     ["Repeat the same message louder / in caps", "كرّر نفس الرسالة بحروف كبيرة", 0],
     ["Assume he isn't paying attention", "افترض أنه غير منتبه", 0.1],
     ["Ask someone else to talk to him", "اطلب من شخص آخر أن يكلمه", 0.3]]),

  q(19, "Personal", "Teamwork", "Medium",
    { en: "A teammate has a different opinion than yours. How do you handle it?",
      ar: "أحد أعضاء الفريق لديه رأي مختلف عن رأيك. كيف تتعامل؟" },
    [["Ask about his reasoning, compare it to yours, and agree on a criterion to decide",
      "تسأل عن أسبابه وتقارنها بأسبابك وتتفقان على معيار للاختيار", 1],
     ["Insist on your opinion because you're more experienced", "تصر على رأيك لأنك أكثر خبرة", 0],
     ["Give up immediately to avoid conflict", "تتنازل فورًا لتجنب الخلاف", 0.3],
     ["Escalate to the manager right away", "ترفع الأمر للمدير مباشرة", 0.2]]),

  q(20, "Personal", "Teamwork", "Easy",
    { en: "You finished your tasks early and the team is behind. What do you do?",
      ar: "أنهيت مهامك مبكرًا والفريق متأخر. ماذا تفعل؟" },
    [["Ask where help is needed most and take a task", "تسأل أين الحاجة أكبر وتأخذ مهمة", 1],
     ["Wait for someone to ask you", "تنتظر حتى يطلب منك أحد", 0.3],
     ["Start a new personal project", "تبدأ مشروعًا شخصيًا جديدًا", 0.1],
     ["Leave early", "تنصرف مبكرًا", 0]]),

  q(21, "Personal", "Time Management", "Easy",
    { en: "You have three tasks: urgent and important, important but can wait, and a small easy one. How do you order them?",
      ar: "لديك ثلاث مهام: عاجلة ومهمة، ومهمة يمكن تأجيلها، وثالثة بسيطة. كيف ترتبها؟" },
    [["Urgent+important first, then plan a time for the important one, then the small one",
      "العاجلة والمهمة أولًا، ثم تحدد وقتًا للمهمة المهمة، ثم البسيطة", 1],
     ["The easy one first to feel productive", "البسيطة أولًا لتشعر بالإنجاز", 0.3],
     ["Work on all three at the same time", "تعمل على الثلاثة في نفس الوقت", 0],
     ["Whatever arrives in your inbox first", "حسب ما يصل إلى بريدك أولًا", 0]]),

  q(22, "Personal", "Time Management", "Medium",
    { en: "A task is taking far longer than estimated. What's the best move?",
      ar: "مهمة تستغرق وقتًا أطول بكثير من المتوقع. ما أفضل تصرف؟" },
    [["Re-estimate, tell stakeholders early, and propose a reduced scope",
      "تعيد التقدير وتخبر المعنيين مبكرًا وتقترح تقليل النطاق", 1],
     ["Work overnight silently", "تعمل ليلًا دون إخبار أحد", 0.2],
     ["Wait until the deadline to report it", "تنتظر حتى موعد التسليم لتخبرهم", 0],
     ["Reduce quality without telling anyone", "تقلل الجودة دون إخبار أحد", 0]]),

  q(23, "Personal", "Prioritization", "Medium",
    { en: "The production site is down, a client wants a demo, and a report is due today. What comes first?",
      ar: "الموقع متوقف، وعميل يريد عرضًا، وتقرير مطلوب اليوم. ما الأولوية؟" },
    [["Restore the site — it blocks all users", "إصلاح الموقع لأنه يعطّل كل المستخدمين", 1],
     ["The client demo", "عرض العميل", 0.2],
     ["The report", "التقرير", 0],
     ["Whatever is fastest", "الأسرع تنفيذًا", 0.1]]),

  q(24, "Personal", "Adaptability", "Medium",
    { en: "Mid-project, the requirements change significantly. What is your reaction?",
      ar: "في منتصف المشروع تتغير المتطلبات بشكل كبير. ما رد فعلك؟" },
    [["Review the impact on time and scope, then replan with the team",
      "تراجع تأثير التغيير على الوقت والنطاق ثم تعيد التخطيط مع الفريق", 1],
     ["Continue the old plan", "تكمل الخطة القديمة", 0],
     ["Complain and wait for instructions", "تعترض وتنتظر التعليمات", 0.1],
     ["Restart everything from zero immediately", "تبدأ كل شيء من الصفر فورًا", 0.2]]),

  q(25, "Personal", "Learning Ability", "Easy",
    { en: "You need a technology you've never used, in two weeks. Best approach?",
      ar: "تحتاج تقنية لم تستخدمها من قبل خلال أسبوعين. ما أفضل طريقة؟" },
    [["Learn the basics, then build a small real project with it",
      "تتعلم الأساسيات ثم تبني بها مشروعًا صغيرًا حقيقيًا", 1],
     ["Watch every tutorial available first", "تشاهد كل الدروس المتاحة أولًا", 0.3],
     ["Copy code without understanding it", "تنسخ الكود بدون فهمه", 0],
     ["Ask someone else to do it", "تطلب من شخص آخر تنفيذها", 0.1]]),

  q(26, "Personal", "Learning Ability", "Medium",
    { en: "You finished a course but forgot most of it a month later. What's the best fix?",
      ar: "أنهيت كورسًا ونسيت معظمه بعد شهر. ما أفضل حل؟" },
    [["Apply it in projects and review with spaced practice",
      "تطبّقه في مشاريع وتراجعه بممارسة موزّعة على فترات", 1],
     ["Watch the same course again from the start", "تعيد مشاهدة نفس الكورس من البداية", 0.3],
     ["Move to a totally different topic", "تنتقل لموضوع مختلف تمامًا", 0.1],
     ["Conclude that you're not good at it", "تستنتج أنك غير جيد في هذا المجال", 0]]),

  q(27, "Personal", "Creativity", "Medium",
    { en: "Users abandon a long signup form. Which idea is most creative AND practical?",
      ar: "المستخدمون يتركون نموذج تسجيل طويل. أي فكرة إبداعية وعملية في نفس الوقت؟" },
    [["Ask only what's needed now and collect the rest gradually later",
      "اطلب ما يلزم الآن فقط واجمع الباقي تدريجيًا لاحقًا", 1],
     ["Make the font smaller so it looks shorter", "صغّر الخط ليبدو النموذج أقصر", 0],
     ["Add a progress bar only", "أضف شريط تقدم فقط", 0.4],
     ["Remove the form entirely", "احذف النموذج بالكامل", 0.1]]),

  q(28, "Personal", "Creativity", "Hard",
    { en: "You have no budget for design assets for a product page. Best creative solution?",
      ar: "ليس لديك ميزانية لعناصر تصميم لصفحة منتج. ما الحل الإبداعي الأفضل؟" },
    [["Build a strong layout with typography, spacing and a limited color system",
      "ابنِ تخطيطًا قويًا بالاعتماد على الخطوط والمسافات ونظام ألوان محدود", 1],
     ["Use random images from the internet", "استخدم صورًا عشوائية من الإنترنت", 0],
     ["Leave the page empty", "اترك الصفحة فارغة", 0],
     ["Copy a competitor's page exactly", "انسخ صفحة منافس كما هي", 0.1]]),

  /* ---------------- TECHNICAL ---------------- */
  q(29, "Technical", "Digital Literacy", "Easy",
    { en: "What does a file with the extension .csv usually contain?",
      ar: "ماذا يحتوي عادةً الملف بامتداد ‎.csv؟" },
    [["Table data separated by commas", "بيانات جدولية مفصولة بفواصل", 1],
     ["A compressed video", "فيديو مضغوط", 0],
     ["An executable program", "برنامج قابل للتشغيل", 0],
     ["An image", "صورة", 0]]),

  q(30, "Technical", "Digital Literacy", "Easy",
    { en: "What does “cloud storage” mean in practice?",
      ar: "ماذا يعني «التخزين السحابي» عمليًا؟" },
    [["Your files are stored on remote servers and accessed over the internet",
      "ملفاتك مخزنة على خوادم بعيدة ويتم الوصول لها عبر الإنترنت", 1],
     ["Files are stored only on your device", "الملفات مخزنة على جهازك فقط", 0],
     ["Files are stored in RAM", "الملفات مخزنة في الذاكرة العشوائية", 0],
     ["Files are deleted automatically", "الملفات تُحذف تلقائيًا", 0]]),

  q(31, "Technical", "Technology Awareness", "Easy",
    { en: "Which pair correctly matches a tool to its main job?",
      ar: "أي زوج يربط الأداة بوظيفتها الأساسية بشكل صحيح؟" },
    [["Git → version control", "Git ← إدارة إصدارات الكود", 1],
     ["Excel → building mobile apps", "Excel ← بناء تطبيقات الموبايل", 0],
     ["Figma → managing databases", "Figma ← إدارة قواعد البيانات", 0],
     ["Docker → editing videos", "Docker ← تحرير الفيديو", 0]]),

  q(32, "Technical", "Technology Awareness", "Medium",
    { en: "What is an API, simply?",
      ar: "ما هو الـAPI ببساطة؟" },
    [["A defined way for two programs to talk to each other",
      "طريقة محددة تسمح لبرنامجين بالتواصل مع بعضهما", 1],
     ["A programming language", "لغة برمجة", 0],
     ["A type of database", "نوع من قواعد البيانات", 0],
     ["A design tool", "أداة تصميم", 0]]),

  q(33, "Technical", "Computational Thinking", "Medium",
    { en: "You must find one name in a sorted list of 1,000,000 names. Which approach is most efficient?",
      ar: "تريد إيجاد اسم واحد في قائمة مرتبة تحتوي على مليون اسم. أي طريقة أكفأ؟" },
    [["Split the list in half repeatedly (binary search)", "قسّم القائمة إلى نصفين بشكل متكرر (بحث ثنائي)", 1],
     ["Check every name from the start", "افحص كل اسم من البداية", 0.2],
     ["Check names randomly", "افحص أسماء عشوائية", 0],
     ["Sort the list again first", "أعد ترتيب القائمة أولًا", 0.1]]),

  q(34, "Technical", "Computational Thinking", "Easy",
    { en: "What is an “algorithm”?",
      ar: "ما معنى «الخوارزمية»؟" },
    [["A clear ordered set of steps to solve a problem", "مجموعة خطوات مرتبة وواضحة لحل مشكلة", 1],
     ["A programming language", "لغة برمجة", 0],
     ["A hardware component", "قطعة عتاد", 0],
     ["A type of file", "نوع من الملفات", 0]]),

  q(35, "Technical", "Programming Basics", "Easy",
    { en: "What does a loop do in programming?",
      ar: "ماذا تفعل الحلقة (Loop) في البرمجة؟" },
    [["Repeats a block of code while a condition holds", "تكرر مجموعة أوامر طالما تحقق شرط معين", 1],
     ["Stores a single value", "تخزن قيمة واحدة", 0],
     ["Connects to the internet", "تتصل بالإنترنت", 0],
     ["Styles the page", "تنسّق شكل الصفحة", 0]]),

  q(36, "Technical", "Programming Basics", "Medium",
    { en: "In Python, what is the result of len(\"data\")?",
      ar: "في بايثون، ما ناتج len(\"data\")؟" },
    [["4", "4", 1], ["3", "3", 0], ["\"data\"", "\"data\"", 0], ["An error", "خطأ", 0]]),

  q(37, "Technical", "Programming Basics", "Medium",
    { en: "What is a variable?",
      ar: "ما هو المتغير (Variable)؟" },
    [["A named container that holds a value", "حاوية لها اسم تحتفظ بقيمة", 1],
     ["A fixed value that can never change", "قيمة ثابتة لا تتغير أبدًا", 0.2],
     ["A kind of loop", "نوع من الحلقات", 0],
     ["A database table", "جدول في قاعدة بيانات", 0]]),

  q(38, "Technical", "Web Development Basics", "Easy",
    { en: "What is CSS mainly used for?",
      ar: "فيمَ تُستخدم CSS بشكل أساسي؟" },
    [["Styling and layout of web pages", "تنسيق شكل صفحات الويب وتخطيطها", 1],
     ["Storing data", "تخزين البيانات", 0],
     ["Server logic", "منطق الخادم", 0],
     ["Network security", "أمن الشبكات", 0]]),

  q(39, "Technical", "Web Development Basics", "Medium",
    { en: "What does the browser do with HTML?",
      ar: "ماذا يفعل المتصفح بالـHTML؟" },
    [["Reads its structure and renders the page content", "يقرأ بنيتها ويعرض محتوى الصفحة", 1],
     ["Compiles it into machine code", "يحوّلها إلى لغة الآلة", 0],
     ["Stores it in a database", "يخزنها في قاعدة بيانات", 0],
     ["Encrypts it", "يشفّرها", 0]]),

  q(40, "Technical", "Database Basics", "Easy",
    { en: "What does SQL SELECT do?",
      ar: "ماذا تفعل جملة SELECT في SQL؟" },
    [["Reads/returns data from a table", "تقرأ وتُرجع بيانات من جدول", 1],
     ["Deletes a table", "تحذف جدولًا", 0],
     ["Creates a user", "تنشئ مستخدمًا", 0],
     ["Restarts the server", "تعيد تشغيل الخادم", 0]]),

  q(41, "Technical", "Database Basics", "Medium",
    { en: "What is a primary key?",
      ar: "ما هو المفتاح الأساسي (Primary Key)؟" },
    [["A column whose value uniquely identifies each row", "عمود قيمته تميّز كل صف بشكل فريد", 1],
     ["The first column in the table", "أول عمود في الجدول", 0.2],
     ["A password for the database", "كلمة مرور قاعدة البيانات", 0],
     ["A backup file", "ملف نسخة احتياطية", 0]]),

  q(42, "Technical", "Cybersecurity Awareness", "Easy",
    { en: "You get an email asking you to “verify your password” via a link. What do you do?",
      ar: "وصلتك رسالة تطلب «تأكيد كلمة المرور» عبر رابط. ماذا تفعل؟" },
    [["Don't click; go to the official site directly and report the email",
      "لا تضغط الرابط؛ ادخل الموقع الرسمي مباشرة وأبلغ عن الرسالة", 1],
     ["Click and enter your password", "تضغط وتدخل كلمة المرور", 0],
     ["Reply asking if it's real", "ترد وتسأل إن كانت حقيقية", 0.1],
     ["Forward it to colleagues", "ترسلها لزملائك", 0]]),

  q(43, "Technical", "Cybersecurity Awareness", "Medium",
    { en: "What does two-factor authentication (2FA) add?",
      ar: "ماذا يضيف التحقق بخطوتين (2FA)؟" },
    [["A second proof of identity besides the password", "دليل هوية ثانٍ بجانب كلمة المرور", 1],
     ["A stronger password automatically", "كلمة مرور أقوى تلقائيًا", 0.2],
     ["Faster login", "تسجيل دخول أسرع", 0],
     ["Encryption of your hard disk", "تشفير القرص الصلب", 0]]),

  q(44, "Technical", "AI / ML Awareness", "Easy",
    { en: "What does a machine learning model mainly do?",
      ar: "ماذا يفعل نموذج تعلّم الآلة بشكل أساسي؟" },
    [["Learns patterns from data to make predictions", "يتعلم أنماطًا من البيانات ليقوم بتنبؤات", 1],
     ["Follows fixed rules written by a developer", "ينفذ قواعد ثابتة كتبها المبرمج", 0.2],
     ["Stores data safely", "يخزن البيانات بأمان", 0],
     ["Designs user interfaces", "يصمم واجهات المستخدم", 0]]),

  q(45, "Technical", "AI / ML Awareness", "Medium",
    { en: "Why is training data quality important?",
      ar: "لماذا تُعد جودة بيانات التدريب مهمة؟" },
    [["Biased or wrong data produces biased or wrong predictions",
      "البيانات المنحازة أو الخاطئة تنتج تنبؤات منحازة أو خاطئة", 1],
     ["It only affects training speed", "تؤثر على سرعة التدريب فقط", 0.2],
     ["It doesn't matter with large models", "لا تهم مع النماذج الكبيرة", 0],
     ["It only matters for images", "تهم في الصور فقط", 0]]),

  q(46, "Technical", "Cloud / Networking Basics", "Easy",
    { en: "What does an IP address identify?",
      ar: "ماذا يحدد عنوان الـIP؟" },
    [["A device's address on a network", "عنوان الجهاز على الشبكة", 1],
     ["The website's design", "تصميم الموقع", 0],
     ["The user's password", "كلمة مرور المستخدم", 0],
     ["The file size", "حجم الملف", 0]]),

  q(47, "Technical", "Cloud / Networking Basics", "Medium",
    { en: "A main benefit of cloud computing for a small startup is:",
      ar: "من أهم فوائد الحوسبة السحابية لشركة ناشئة صغيرة:" },
    [["Paying for resources as you use them instead of buying servers",
      "الدفع حسب الاستخدام بدلًا من شراء خوادم", 1],
     ["It's always free", "أنها مجانية دائمًا", 0],
     ["It removes the need for security", "أنها تلغي الحاجة للأمان", 0],
     ["It makes code run without bugs", "أنها تجعل الكود بلا أخطاء", 0]]),

  q(48, "Technical", "Mathematics", "Medium",
    { en: "A product costs 250 and is discounted by 20%. What is the new price?",
      ar: "منتج سعره 250 وعليه خصم 20%. ما السعر الجديد؟" },
    [["200", "200", 1], ["230", "230", 0], ["180", "180", 0], ["210", "210", 0]]),

  q(49, "Technical", "Mathematics", "Medium",
    { en: "In a dataset of 5 values: 2, 4, 4, 6, 9 — what is the average (mean)?",
      ar: "في مجموعة بيانات: 2، 4، 4، 6، 9 — ما المتوسط الحسابي؟" },
    [["5", "5", 1], ["4", "4", 0], ["6", "6", 0], ["4.5", "4.5", 0]]),

  q(50, "Technical", "Mathematics", "Hard",
    { en: "A model is correct in 180 of 240 cases. What is its accuracy?",
      ar: "نموذج أصاب في 180 حالة من 240. ما نسبة دقته؟" },
    [["75%", "75%", 1], ["60%", "60%", 0], ["80%", "80%", 0], ["70%", "70%", 0]]),
];

/** Build one assessment: 15 random questions, balanced across categories. */
function buildAssessment(total = 15) {
  const byCat = { Cognitive: [], Personal: [], Technical: [] };
  QUESTION_BANK.forEach((item) => byCat[item.category].push(item));

  const quota = { Cognitive: 5, Personal: 5, Technical: 5 };
  let picked = [];
  Object.keys(quota).forEach((cat) => {
    // avoid repeating the same skill twice when possible
    const pool = shuffle(byCat[cat]);
    const seen = new Set();
    const chosen = [];
    pool.forEach((item) => {
      if (chosen.length < quota[cat] && !seen.has(item.skill)) {
        seen.add(item.skill);
        chosen.push(item);
      }
    });
    pool.forEach((item) => {
      if (chosen.length < quota[cat] && !chosen.includes(item)) chosen.push(item);
    });
    picked = picked.concat(chosen);
  });

  picked = shuffle(picked).slice(0, total);

  // randomize the option order and append the "I don't know" option last
  return picked.map((item) => ({
    ...item,
    options: shuffle(item.answers).concat([{ text: null, weight: 0, unknown: true }]),
  }));
}
