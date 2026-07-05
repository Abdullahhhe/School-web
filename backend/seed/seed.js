/**
 * سكربت تعبئة قاعدة البيانات بالمنهج التعليمي الكامل (المستويات 0-4) وخريطة الطريق.
 * تشغيل: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const Course = require('../models/Course');
const Roadmap = require('../models/Roadmap');
const User = require('../models/User');

const courses = [
  // ===================== المستوى 0 — مقدمة =====================
  {
    title: 'ما هو الموقع الإلكتروني؟',
    level: 0,
    track: 'intro',
    order: 1,
    description: 'تعرّف على معنى الموقع الإلكتروني من خلال قصة وأمثلة بسيطة.',
    videoUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
    estimatedMinutes: 5,
    content:
      'الموقع الإلكتروني هو مثل بيت صغير على الإنترنت 🏠. لكل بيت باب (الرابط)، وغرف (الصفحات)، وأثاث (الصور والنصوص). ' +
      'حين تكتب اسم موقع في المتصفح، فأنت تطرق باب هذا البيت وتدخل لتشاهد ما بداخله!',
    badgeOnComplete: { id: 'intro-1', title: 'مستكشف الإنترنت 🌐', icon: '🌐' },
    exercises: [],
  },
  {
    title: 'ما هو المتصفح ومعنى البرمجة؟',
    level: 0,
    track: 'intro',
    order: 2,
    description: 'تعرّف على المتصفح كنافذة لرؤية المواقع، وعلى البرمجة كلغة نتحدث بها مع الحاسوب.',
    videoUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
    estimatedMinutes: 6,
    content:
      'المتصفح (مثل Chrome) هو نظارتك السحرية لرؤية بيوت الإنترنت 🕶️. ' +
      'والبرمجة هي لغة سرية نكتبها لنخبر الحاسوب بالضبط ماذا يرسم وماذا يفعل، تمامًا كما تكتب وصفة طبخ للحاسوب لكي يحضّر لك موقعًا!',
    badgeOnComplete: { id: 'intro-2', title: 'صديق الحاسوب 🤖', icon: '🤖' },
    exercises: [],
  },

  // ===================== المستوى 1 — HTML =====================
  {
    title: 'أول صفحة لي بلغة HTML',
    level: 1,
    track: 'html',
    order: 1,
    description: 'تعلّم وسوم العنوان <h1> والفقرة <p> وابنِ أول صفحة بسيطة.',
    videoUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
    estimatedMinutes: 12,
    content:
      'وسم <h1> يكتب عنوانًا كبيرًا وواضحًا، تمامًا كعنوان قصة. ووسم <p> يكتب فقرة من الكلام، كصفحة في كتاب. ' +
      'كل وسم له بداية <وسم> ونهاية </وسم>، تمامًا كصندوق يفتح ويُغلق!',
    badgeOnComplete: { id: 'html-1', title: 'كاتب الصفحات 📝', icon: '📝' },
    exercises: [
      {
        exerciseId: 'html-1-ex1',
        title: 'اكتب عنوانًا',
        instructions: 'استخدم وسم <h1> لكتابة العبارة: مرحبًا بالعالم',
        language: 'html',
        starterCode: '<!-- اكتب الكود هنا -->\n',
        checkPattern: '<h1[^>]*>\\s*مرحبًا بالعالم\\s*</h1>',
        checkFlags: 'i',
        successMessage: 'رائع! صنعت أول عنوان لك 🎉',
        hint: 'الشكل الصحيح: <h1>مرحبًا بالعالم</h1>',
      },
      {
        exerciseId: 'html-1-ex2',
        title: 'أضف فقرة',
        instructions: 'بعد العنوان، أضف فقرة <p> تقول: أنا أتعلم البرمجة',
        language: 'html',
        starterCode: '<h1>مرحبًا بالعالم</h1>\n',
        checkPattern: '<p[^>]*>\\s*أنا أتعلم البرمجة\\s*</p>',
        checkFlags: 'i',
        successMessage: 'ممتاز! الفقرة ظهرت بشكل صحيح ✨',
        hint: 'الشكل الصحيح: <p>أنا أتعلم البرمجة</p>',
      },
    ],
  },
  {
    title: 'الصور والروابط',
    level: 1,
    track: 'html',
    order: 2,
    description: 'تعلّم إضافة صورة بوسم <img> ورابط بوسم <a>.',
    videoUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
    estimatedMinutes: 10,
    content:
      'وسم <img> يضع صورة في صفحتك، ويحتاج خاصية src لمكان الصورة. ' +
      'وسم <a> يصنع رابطًا قابلًا للنقر، ويحتاج خاصية href للوجهة. فكّر بالرابط كباب سحري ينقلك لمكان آخر!',
    badgeOnComplete: { id: 'html-2', title: 'رسام الصفحات 🖼️', icon: '🖼️' },
    exercises: [
      {
        exerciseId: 'html-2-ex1',
        title: 'أضف صورة',
        instructions: 'أضف وسم <img> له خاصية src تساوي "cat.png"',
        language: 'html',
        starterCode: '<h1>حيواناتي المفضلة</h1>\n',
        checkPattern: '<img[^>]*src\\s*=\\s*["\']cat\\.png["\']',
        checkFlags: 'i',
        successMessage: 'الصورة ظهرت! 🐱',
        hint: 'الشكل الصحيح: <img src="cat.png" alt="قطة" />',
      },
      {
        exerciseId: 'html-2-ex2',
        title: 'أضف رابطًا',
        instructions: 'أضف رابطًا <a> وجهته "https://example.com" ونصّه "زورونا"',
        language: 'html',
        starterCode: '<h1>موقعي</h1>\n',
        checkPattern: '<a[^>]*href\\s*=\\s*["\']https://example\\.com["\'][^>]*>\\s*زورونا\\s*</a>',
        checkFlags: 'i',
        successMessage: 'رابط رائع! 🔗',
        hint: 'الشكل الصحيح: <a href="https://example.com">زورونا</a>',
      },
    ],
  },
  {
    title: 'القوائم: ul و li',
    level: 1,
    track: 'html',
    order: 3,
    description: 'تعلّم بناء قائمة بعناصرها باستخدام <ul> و <li>.',
    videoUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
    estimatedMinutes: 9,
    content:
      'وسم <ul> يصنع قائمة، وكل عنصر بداخلها يوضع في <li>. تخيّلها كسلة فيها أشياء، كل شيء له <li> خاص به!',
    badgeOnComplete: { id: 'html-3', title: 'منظّم القوائم 📋', icon: '📋' },
    exercises: [
      {
        exerciseId: 'html-3-ex1',
        title: 'اصنع قائمة ألعابك',
        instructions: 'اصنع قائمة <ul> تحتوي على عنصرين <li>: "كرة" و"دراجة"',
        language: 'html',
        starterCode: '<h1>ألعابي</h1>\n',
        checkPattern: '<ul>[\\s\\S]*<li>\\s*كرة\\s*</li>[\\s\\S]*<li>\\s*دراجة\\s*</li>[\\s\\S]*</ul>',
        checkFlags: 'i',
        successMessage: 'قائمة جميلة! 🎾🚲',
        hint: 'الشكل الصحيح:\n<ul>\n  <li>كرة</li>\n  <li>دراجة</li>\n</ul>',
      },
    ],
  },

  // ===================== المستوى 2 — CSS =====================
  {
    title: 'الألوان والخطوط',
    level: 2,
    track: 'css',
    order: 1,
    description: 'تعلّم تلوين النصوص وتغيير حجم الخط باستخدام CSS.',
    videoUrl: 'https://www.youtube.com/watch?v=yfoY53QXEnI',
    estimatedMinutes: 11,
    content:
      'CSS هو صندوق ألوان وفرشاة موقعك 🎨. باستخدام color تُلوّن النص، وباستخدام font-size تُكبّر الخط أو تُصغّره.',
    badgeOnComplete: { id: 'css-1', title: 'فنان الألوان 🎨', icon: '🎨' },
    exercises: [
      {
        exerciseId: 'css-1-ex1',
        title: 'لوّن العنوان',
        instructions: 'في عنصر <style>، اجعل لون h1 يساوي "hotpink"',
        language: 'css',
        starterCode: '<h1>عنواني الملوّن</h1>\n<style>\n  /* اكتب الكود هنا */\n</style>',
        checkPattern: 'h1\\s*\\{[^}]*color\\s*:\\s*hotpink',
        checkFlags: 'i',
        successMessage: 'لون رائع! 💖',
        hint: 'h1 { color: hotpink; }',
      },
    ],
  },
  {
    title: 'المسافات والحدود',
    level: 2,
    track: 'css',
    order: 2,
    description: 'تعلّم استخدام padding وmargin وborder لترتيب العناصر.',
    videoUrl: 'https://www.youtube.com/watch?v=yfoY53QXEnI',
    estimatedMinutes: 10,
    content:
      'padding هو المساحة بداخل الصندوق، وmargin هو المساحة خارجه، وborder هو حدود الصندوق. فكّر بالصندوق كهدية، padding هو القطن بالداخل، وmargin هو المسافة بينه وبين الهدايا الأخرى!',
    badgeOnComplete: { id: 'css-2', title: 'مهندس الصناديق 📦', icon: '📦' },
    exercises: [
      {
        exerciseId: 'css-2-ex1',
        title: 'أضف حدودًا',
        instructions: 'اجعل لعنصر div خاصية border تساوي "3px solid purple"',
        language: 'css',
        starterCode: '<div>صندوقي</div>\n<style>\n  /* اكتب الكود هنا */\n</style>',
        checkPattern: 'div\\s*\\{[^}]*border\\s*:\\s*3px\\s+solid\\s+purple',
        checkFlags: 'i',
        successMessage: 'حدود جميلة! 🟪',
        hint: 'div { border: 3px solid purple; }',
      },
    ],
  },
  {
    title: 'مشروع: بطاقتي الشخصية',
    level: 2,
    track: 'css',
    order: 3,
    description: 'مشروع صغير: صمّم بطاقة تعريفية بصورتك واسمك وهوايتك.',
    videoUrl: 'https://www.youtube.com/watch?v=yfoY53QXEnI',
    estimatedMinutes: 15,
    content:
      'الآن ستجمع كل ما تعلمته! اصنع بطاقة فيها اسمك وهوايتك، ولوّنها بالألوان التي تحبها، وأضف لها حدودًا مستديرة باستخدام border-radius.',
    badgeOnComplete: { id: 'css-3', title: 'مصمم البطاقات 🪪', icon: '🪪' },
    exercises: [
      {
        exerciseId: 'css-3-ex1',
        title: 'حواف مستديرة',
        instructions: 'اجعل لعنصر له class="card" خاصية border-radius تساوي "20px"',
        language: 'css',
        starterCode: '<div class="card">بطاقتي</div>\n<style>\n  /* اكتب الكود هنا */\n</style>',
        checkPattern: '\\.card\\s*\\{[^}]*border-radius\\s*:\\s*20px',
        checkFlags: 'i',
        successMessage: 'بطاقة ناعمة الحواف! 😍',
        hint: '.card { border-radius: 20px; }',
      },
    ],
  },

  // ===================== المستوى 3 — JavaScript =====================
  {
    title: 'المتغيرات والشروط',
    level: 3,
    track: 'javascript',
    order: 1,
    description: 'تعلّم تخزين القيم في متغيرات، واتخاذ القرارات باستخدام if.',
    videoUrl: 'https://www.youtube.com/watch?v=hdI2bqOjy3c',
    estimatedMinutes: 13,
    content:
      'المتغيّر هو صندوق له اسم تضع بداخله قيمة، مثل: let age = 9. وجملة if تجعل الحاسوب يفكّر: "إذا كان كذا... افعل كذا"، تمامًا كقرار تتخذه في حياتك اليومية!',
    badgeOnComplete: { id: 'js-1', title: 'مفكّر صغير 🧠', icon: '🧠' },
    exercises: [
      {
        exerciseId: 'js-1-ex1',
        title: 'أنشئ متغيرًا',
        instructions: 'أنشئ متغيرًا باسم age وقيمته 9 باستخدام let',
        language: 'javascript',
        starterCode: '// اكتب الكود هنا\n',
        checkPattern: 'let\\s+age\\s*=\\s*9',
        checkFlags: 'i',
        successMessage: 'متغيّر مثالي! 🔢',
        hint: 'let age = 9;',
      },
    ],
  },
  {
    title: 'الحلقات التكرارية',
    level: 3,
    track: 'javascript',
    order: 2,
    description: 'تعلّم تكرار الأوامر باستخدام for بدل تكرارها يدويًا.',
    videoUrl: 'https://www.youtube.com/watch?v=hdI2bqOjy3c',
    estimatedMinutes: 12,
    content:
      'الحلقة for تجعل الحاسوب يكرّر أمرًا عدة مرات بدون أن تكتبه أنت مرارًا، مثل أن تطلب من صديقك "كرّر التصفيق 5 مرات" بدل أن تطلب التصفيق 5 مرات منفصلة.',
    badgeOnComplete: { id: 'js-2', title: 'سيد التكرار 🔁', icon: '🔁' },
    exercises: [
      {
        exerciseId: 'js-2-ex1',
        title: 'كرّر 5 مرات',
        instructions: 'اكتب حلقة for تطبع "مرحبًا" داخل console.log خمس مرات',
        language: 'javascript',
        starterCode: '// اكتب الكود هنا\n',
        checkPattern: 'for\\s*\\(.*i\\s*<\\s*5.*\\)\\s*\\{[\\s\\S]*console\\.log',
        checkFlags: 'i',
        successMessage: 'حلقة مضبوطة! 🔁',
        hint: 'for (let i = 0; i < 5; i++) { console.log("مرحبًا"); }',
      },
    ],
  },
  {
    title: 'مشروع: العداد التفاعلي',
    level: 3,
    track: 'javascript',
    order: 3,
    description: 'اصنع زر عداد يزيد رقمًا في كل ضغطة باستخدام onclick.',
    videoUrl: 'https://www.youtube.com/watch?v=hdI2bqOjy3c',
    estimatedMinutes: 14,
    content:
      'الأحداث (Events) مثل onclick تجعل موقعك يستجيب لضغطات الطفل، تمامًا كجرس الباب الذي يرن عندما تضغط عليه! سنصنع زرًا يزيد عددًا في كل ضغطة.',
    badgeOnComplete: { id: 'js-3', title: 'صانع التفاعل 🕹️', icon: '🕹️' },
    exercises: [
      {
        exerciseId: 'js-3-ex1',
        title: 'زر العداد',
        instructions: 'أضف خاصية onclick لزر بحيث يزيد قيمة متغيّر count ويطبعها',
        language: 'javascript',
        starterCode:
          '<button id="btn">اضغط هنا</button>\n<script>\n  let count = 0;\n  // أضف الكود هنا\n</script>',
        checkPattern: "addEventListener\\(['\"]click['\"]",
        checkFlags: 'i',
        successMessage: 'عداد يعمل بنجاح! ➕',
        hint: 'document.getElementById("btn").addEventListener("click", () => { count++; console.log(count); });',
      },
    ],
  },
  {
    title: 'مشروع: غيّر اللون بضغطة',
    level: 3,
    track: 'javascript',
    order: 4,
    description: 'اصنع زرًا يغيّر لون الخلفية في كل مرة يُضغط عليها.',
    videoUrl: 'https://www.youtube.com/watch?v=hdI2bqOjy3c',
    estimatedMinutes: 12,
    content:
      'يمكننا تغيير مظهر الصفحة عبر الكود! باستخدام document.body.style.backgroundColor نستطيع تلوين الخلفية بالكامل في لحظة سحرية.',
    badgeOnComplete: { id: 'js-4', title: 'ساحر الألوان 🪄', icon: '🪄' },
    exercises: [
      {
        exerciseId: 'js-4-ex1',
        title: 'غيّر الخلفية',
        instructions: 'اجعل الضغط على الزر يغيّر document.body.style.backgroundColor إلى "lightblue"',
        language: 'javascript',
        starterCode: '<button id="colorBtn">لوّن الخلفية</button>\n<script>\n  // أضف الكود هنا\n</script>',
        checkPattern: "backgroundColor\\s*=\\s*['\"]lightblue['\"]",
        checkFlags: 'i',
        successMessage: 'خلفية ساحرة! 🎇',
        hint: 'document.body.style.backgroundColor = "lightblue";',
      },
    ],
  },

  // ===================== المستوى 4 — المشروع النهائي =====================
  {
    title: 'المشروع النهائي: موقعي الشخصي',
    level: 4,
    track: 'project',
    order: 1,
    description: 'وظّف كل ما تعلمته في HTML وCSS وJavaScript لبناء صفحة Portfolio كاملة.',
    videoUrl: 'https://www.youtube.com/watch?v=hdI2bqOjy3c',
    estimatedMinutes: 25,
    content:
      'حان وقت بناء موقعك الخاص بالكامل! استخدم <h1> لاسمك، و<p> لوصف نفسك، وصورة لك، وألوانًا تحبها، وزرًا تفاعليًا واحدًا على الأقل. هذا الموقع هو إنجازك الكبير! 🏗️',
    badgeOnComplete: { id: 'project-1', title: 'مبرمج خبير 🎓', icon: '🎓' },
    exercises: [
      {
        exerciseId: 'project-1-ex1',
        title: 'صفحتي الكاملة',
        instructions:
          'اصنع صفحة فيها: عنوان <h1> باسمك، فقرة <p> عنك، وزر واحد على الأقل بخاصية onclick أو addEventListener',
        language: 'html',
        starterCode:
          '<h1>اسمي هنا</h1>\n<p>أنا أحب البرمجة!</p>\n<button id="myBtn">اضغط هنا</button>\n<script>\n  // أضف تفاعلًا هنا\n</script>',
        checkPattern: '<h1[^>]*>[\\s\\S]+</h1>[\\s\\S]*<p[^>]*>[\\s\\S]+</p>[\\s\\S]*addEventListener',
        checkFlags: 'i',
        successMessage: 'مبروك! أنهيت موقعك الأول بالكامل 🎉🎓',
        hint: 'تأكد من وجود h1 و p وزر مرتبط بـ addEventListener("click", ...)',
      },
    ],
  },
];

const roadmapSteps = [
  {
    title: 'ابدأ رحلتك',
    description: 'تعرّف على عالم الإنترنت والمتصفح والبرمجة بخطوات سهلة.',
    track: 'intro',
    order: 1,
    icon: '🚀',
    nextStep: 'تعلّم وسوم HTML الأساسية',
  },
  {
    title: 'بناء الصفحات بـ HTML',
    description: 'تعلّم كتابة العناوين والفقرات والصور والروابط والقوائم.',
    track: 'html',
    order: 2,
    icon: '🧱',
    nextStep: 'تلوين وتزيين الصفحة بـ CSS',
  },
  {
    title: 'التصميم بـ CSS',
    description: 'أضف الألوان والمسافات والحدود، وصمّم بطاقتك الشخصية.',
    track: 'css',
    order: 3,
    icon: '🎨',
    nextStep: 'تعلّم البرمجة المنطقية بـ JavaScript',
  },
  {
    title: 'البرمجة بـ JavaScript',
    description: 'تعلّم المتغيرات والشروط والحلقات وصنع تفاعلات حقيقية.',
    track: 'javascript',
    order: 4,
    icon: '⚡',
    nextStep: 'بناء مشروعك النهائي',
  },
  {
    title: 'مشروعك النهائي',
    description: 'وظّف كل مهاراتك لبناء موقعك الشخصي الأول الكامل.',
    track: 'project',
    order: 5,
    icon: '🏆',
    nextStep: 'تهانينا، أنت مبرمج صغير الآن!',
  },
];

async function seed() {
  await connectDB();
  console.log('🌱 جاري تعبئة قاعدة البيانات...');

  await Course.deleteMany({});
  await Roadmap.deleteMany({});

  const createdCourses = await Course.insertMany(courses);
  console.log(`✅ تم إنشاء ${createdCourses.length} درسًا`);

  // ربط كل خطوة في خريطة الطريق بأول درس في مسارها
  for (const step of roadmapSteps) {
    const firstCourse = createdCourses.find((c) => c.track === step.track);
    step.relatedCourseId = firstCourse?._id;
  }
  const createdRoadmap = await Roadmap.insertMany(roadmapSteps);
  console.log(`✅ تم إنشاء ${createdRoadmap.length} خطوة في خريطة الطريق`);

  // إنشاء حساب مدير افتراضي للوصول إلى لوحة التحكم (إن لم يكن موجودًا)
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@webkids.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const hashed = await bcrypt.hash(adminPassword, 10);
    await User.create({
      name: 'مدير المنصة',
      email: adminEmail,
      password: hashed,
      avatar: '🛠️',
      role: 'admin',
    });
    console.log(`✅ تم إنشاء حساب المدير: ${adminEmail} / ${adminPassword}`);
  } else {
    console.log('ℹ️ حساب المدير موجود مسبقًا');
  }

  console.log('🎉 اكتملت التعبئة بنجاح!');
  await mongoose.connection.close();
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ فشلت التعبئة:', err);
  process.exit(1);
});
