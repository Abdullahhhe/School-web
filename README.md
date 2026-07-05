# 🧰 ورشة الكود الصغيرة (WebKids)

منصة تعليمية مجانية تُعلّم الأطفال أساسيات تطوير الويب (HTML / CSS / JavaScript) بطريقة مبسطة
وتفاعلية، مع محرر كود مباشر، نظام تقدّم وشارات، ووضع خاص لولي الأمر.

## 🧱 المكدّس التقني

| الجزء       | التقنية                                            |
| ----------- | --------------------------------------------------- |
| Frontend    | Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Monaco Editor |
| Backend     | Node.js + Express                                  |
| Database    | MongoDB + Mongoose                                  |
| Auth        | JWT + bcrypt                                        |

## 📁 هيكلية المشروع

```
webkids/
├── backend/          # Express API + MongoDB models
│   ├── server.js
│   ├── config/db.js
│   ├── models/        (User, Course, Roadmap)
│   ├── controllers/
│   ├── routes/
│   ├── middleware/auth.js
│   └── seed/seed.js   # تعبئة المنهج الكامل (المستويات 0-4)
└── frontend/          # Next.js App Router
    ├── app/
    │   ├── page.tsx              /
    │   ├── courses/page.tsx      /courses
    │   ├── course/[id]/page.tsx  /course/:id
    │   ├── playground/page.tsx   /playground
    │   ├── roadmap/page.tsx      /roadmap
    │   ├── profile/page.tsx      /profile
    │   ├── parent/page.tsx       /parent
    │   └── about/page.tsx        /about
    ├── components/    (Navbar, CourseCard, ExercisePlayer, CodeEditor, ...)
    ├── lib/            (api.ts, types.ts, trackMeta.ts)
    └── data/           (نسخة احتياطية محلية من المنهج تعمل بدون خادم)
```

## ▶️ التشغيل محليًا

### 1. قاعدة البيانات

تأكد من تشغيل MongoDB محليًا (أو استخدم رابط MongoDB Atlas):

```bash
mongod --dbpath ./data
```

### 2. الخادم (Backend)

```bash
cd backend
npm install
cp .env.example .env     # ثم عدّل MONGO_URI و JWT_SECRET إذا لزم
npm run seed              # يعبّئ قاعدة البيانات بالمنهج الكامل وخريطة الطريق
npm run dev                # يشغّل الخادم على http://localhost:5000
```

### 3. الواجهة (Frontend)

```bash
cd frontend
npm install
cp .env.local.example .env.local   # NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev                          # يشغّل الواجهة على http://localhost:3000
```

> 💡 ملاحظة: الواجهة مصمَّمة بحيث تعمل حتى بدون تشغيل الخادم — إن تعذّر الوصول إلى الـ API
> ستستخدم تلقائيًا نسخة محلية من المنهج الموجودة في `frontend/data/`، وهذا مفيد لتجربة
> التصميم والتمارين سريعًا، لكن التقدّم والشارات لا تُحفظ في هذا الوضع التجريبي.

## 🔌 نقاط API الرئيسية

| Method | Endpoint              | الوصف                                  |
| ------ | ---------------------- | --------------------------------------- |
| POST   | `/auth/register`       | إنشاء حساب طفل جديد                     |
| POST   | `/auth/login`          | تسجيل الدخول                             |
| GET    | `/courses?track=html`  | قائمة الدروس (فلترة اختيارية بالمسار)    |
| GET    | `/course/:id`          | تفاصيل درس واحد مع تمارينه               |
| POST   | `/progress/update`     | تسجيل إكمال تمرين/درس ومنح الشارات       |
| GET    | `/progress/:userId`    | تقدّم المستخدم الحالي                    |
| GET    | `/roadmap`              | خطوات خريطة الطريق                       |

جميع المسارات محمية بـ JWT عبر `Authorization: Bearer <token>` ما عدا `/auth/*` و`/courses`
و`/course/:id` و`/roadmap` التي تبقى عامة.

## 🧩 آلية التصحيح الآلي للتمارين

كل تمرين في قاعدة البيانات يحتوي على `checkPattern` (نص Regex) و`checkFlags`. عند الضغط على
"تحقق من الحل"، يتم بناء `RegExp` من هذا النص ومطابقته مباشرة مع كود الطفل المكتوب في محرر
Monaco — هذا يجعل إضافة تمارين جديدة سهلة جدًا: فقط أضف عنصرًا جديدًا في مصفوفة `exercises`
داخل `backend/seed/seed.js` (ونسخته المطابقة في `frontend/data/courses.ts` لتجربة عدم الاتصال).

## 🎨 لغة التصميم

الهوية البصرية مستوحاة من "ورق المخططات الهندسية" (Blueprint) و"الطابوق" كرمز لبناء الموقع
قطعة فوق قطعة: خلفية شبكية فاتحة، بطاقات بظل سفلي ثخين يشبه الكتلة المرتفعة، وشريط تقدّم على
شكل جدار طابوق يُبنى تدريجيًا. الخط العريض `Baloo Bhaijaan 2` للعناوين، و`IBM Plex Sans Arabic`
لنصوص المحتوى — كلاهما يدعم العربية بشكل كامل عبر `next/font/google`.

## 🚀 أفكار للتوسعة المستقبلية

- استبدال التحقق بـ Regex بتنفيذ فعلي للكود (Web Workers / sandbox) لتمارين JavaScript المعقّدة.
- إضافة فيديوهات حقيقية (رفعها على S3/Cloudinary وربط `videoUrl`).
- لوحة Admin لإضافة/تعديل الدروس دون لمس الكود مباشرة.
- إشعارات بريدية أسبوعية لولي الأمر عبر Cron Job (مكان جاهز للتوسعة في `app/parent/page.tsx`).
- اختبار الوحدات (Jest) لمسارات الباك إند وخطافات الواجهة.
"# School-web" 
