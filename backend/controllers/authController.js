const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_TIME_MS = 15 * 60 * 1000; // 15 دقيقة قفل بعد محاولات فاشلة متكررة
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/; // 6 أحرف على الأقل + حرف ورقم

function signToken(user) {
  return jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

function publicUser(user) {
  const obj = user.toJSON();
  delete obj.password;
  delete obj.failedLoginAttempts;
  delete obj.lockUntil;
  return obj;
}

// POST /auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password, parentEmail, avatar } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'الاسم والبريد وكلمة المرور مطلوبة' });
    }
    if (!PASSWORD_REGEX.test(password)) {
      return res
        .status(400)
        .json({ message: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل وتحتوي على حرف ورقم' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: 'هذا البريد مستخدم مسبقًا' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      parentEmail,
      avatar: avatar || '🦊',
    });

    const token = signToken(user);
    res.status(201).json({ token, user: publicUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'تعذّر إنشاء الحساب', error: err.message });
  }
};

// POST /auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'البريد وكلمة المرور مطلوبان' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      '+password +failedLoginAttempts +lockUntil'
    );

    // رد عام موحّد لمنع تخمين البريد الموجود (User enumeration)
    const genericError = { message: 'بيانات الدخول غير صحيحة' };

    if (!user) {
      return res.status(401).json(genericError);
    }

    if (user.lockUntil && user.lockUntil > Date.now()) {
      const minutesLeft = Math.ceil((user.lockUntil - Date.now()) / 60000);
      return res
        .status(423)
        .json({ message: `الحساب مقفول مؤقتًا لكثرة المحاولات الخاطئة، حاول بعد ${minutesLeft} دقيقة` });
    }

    if (user.isActive === false) {
      return res.status(403).json({ message: 'هذا الحساب موقوف، تواصل مع الإدارة' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      user.failedLoginAttempts = (user.failedLoginAttempts || 0) + 1;
      if (user.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
        user.lockUntil = new Date(Date.now() + LOCK_TIME_MS);
        user.failedLoginAttempts = 0;
      }
      await user.save();
      return res.status(401).json(genericError);
    }

    // تسجيل دخول ناجح: تصفير عدّاد المحاولات الفاشلة
    if (user.failedLoginAttempts || user.lockUntil) {
      user.failedLoginAttempts = 0;
      user.lockUntil = null;
      await user.save();
    }

    const token = signToken(user);
    res.json({ token, user: publicUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'تعذّر تسجيل الدخول', error: err.message });
  }
};
