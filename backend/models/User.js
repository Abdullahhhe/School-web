const mongoose = require('mongoose');

const BadgeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    icon: { type: String, default: '🏆' },
    earnedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 40 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    avatar: { type: String, default: '🦊' }, // إيموجي افتراضي كصورة شخصية
    parentEmail: { type: String, trim: true, lowercase: true },
    role: { type: String, enum: ['child', 'parent', 'admin'], default: 'child' },

    progress: {
      html: { type: Number, default: 0, min: 0, max: 100 },
      css: { type: Number, default: 0, min: 0, max: 100 },
      js: { type: Number, default: 0, min: 0, max: 100 },
      project: { type: Number, default: 0, min: 0, max: 100 },
    },

    completedLessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
    completedExercises: [{ type: String }], // exerciseId الفريد داخل الدرس

    badges: [BadgeSchema],
    points: { type: Number, default: 0 },

    // إعدادات وضع ولي الأمر
    screenTimeLimitMinutes: { type: Number, default: 0 }, // 0 = بلا حدود
    weeklyReportEnabled: { type: Boolean, default: true },

    // حماية من محاولات تخمين كلمة المرور (Brute-force lockout)
    failedLoginAttempts: { type: Number, default: 0, select: false },
    lockUntil: { type: Date, default: null, select: false },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// الحساب مقفول مؤقتًا؟
UserSchema.virtual('isLocked').get(function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});

// نسبة التقدّم الكلية للطفل
UserSchema.virtual('overallProgress').get(function () {
  const { html, css, js, project } = this.progress;
  return Math.round((html + css + js + project) / 4);
});

UserSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('User', UserSchema);
