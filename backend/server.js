require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const progressRoutes = require('./routes/progress');
const roadmapRoutes = require('./routes/roadmap');
const adminRoutes = require('./routes/admin');

const app = express();

// --- اتصال بقاعدة البيانات ---
connectDB();

// --- أمان أساسي ---
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
    crossOriginResourcePolicy: { policy: 'same-site' },
  })
);
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(compression());

// تنظيف المدخلات ضد NoSQL Injection (مثل {"$gt": ""}) و HTTP Parameter Pollution
app.use(mongoSanitize());
app.use(hpp());

// تحديد معدل الطلبات لمنع إساءة الاستخدام (خصوصًا على /auth)
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { message: 'محاولات كثيرة جدًا، حاول لاحقًا 🙂' },
});
app.use(generalLimiter);

// --- المسارات (Routes) ---
app.use('/auth', authLimiter, authRoutes);
app.use('/courses', courseRoutes);
app.use('/course', courseRoutes); // يدعم /course/:id أيضًا (نفس الراوتر)
app.use('/progress', progressRoutes);
app.use('/roadmap', roadmapRoutes);
app.use('/admin', adminRoutes);

app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'WebKids API يعمل بنجاح 🚀' });
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: 'المسار غير موجود' });
});

// معالج أخطاء مركزي
app.use((err, _req, res, _next) => {
  console.error(err);
  const isProd = process.env.NODE_ENV === 'production';
  res.status(err.status || 500).json({
    message: err.message || 'حدث خطأ غير متوقع في الخادم',
    ...(isProd ? {} : { stack: err.stack }),
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ WebKids API listening on http://localhost:${PORT}`);
});
