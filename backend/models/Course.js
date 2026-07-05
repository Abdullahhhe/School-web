const mongoose = require('mongoose');

// تمرين تفاعلي واحد داخل الدرس
const ExerciseSchema = new mongoose.Schema(
  {
    exerciseId: { type: String, required: true }, // فريد ضمن الدرس، مثل "html-1-ex1"
    title: { type: String, required: true },
    instructions: { type: String, required: true },
    language: { type: String, enum: ['html', 'css', 'javascript'], required: true },
    starterCode: { type: String, default: '' },

    // طريقة التحقق الآلي: نمط نص بسيط (regex) يجب أن يحققه كود الطفل
    // مخزّن كنص ليُحوَّل إلى RegExp في الواجهة الأمامية بأمان (بدون eval على الخادم)
    checkPattern: { type: String, required: true },
    checkFlags: { type: String, default: 'i' },

    successMessage: { type: String, default: 'أحسنت! 🎉' },
    hint: { type: String, default: '' },
  },
  { _id: false }
);

const CourseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    level: { type: Number, required: true, min: 0, max: 4 }, // 0..4 حسب المنهج
    track: {
      type: String,
      enum: ['intro', 'html', 'css', 'javascript', 'project'],
      required: true,
    },
    order: { type: Number, required: true, default: 0 }, // ترتيب الدرس داخل المسار
    description: { type: String, required: true },
    videoUrl: { type: String, default: '' },
    content: { type: String, required: true }, // محتوى الدرس (Markdown مبسّط)
    estimatedMinutes: { type: Number, default: 10 },
    badgeOnComplete: {
      id: { type: String },
      title: { type: String },
      icon: { type: String, default: '⭐' },
    },
    exercises: [ExerciseSchema],
  },
  { timestamps: true }
);

CourseSchema.index({ track: 1, order: 1 });

module.exports = mongoose.model('Course', CourseSchema);
