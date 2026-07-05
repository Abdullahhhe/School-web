const mongoose = require('mongoose');

const RoadmapSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    track: { type: String, enum: ['intro', 'html', 'css', 'javascript', 'project'], required: true },
    order: { type: Number, required: true },
    icon: { type: String, default: '🧩' },
    nextStep: { type: String, default: '' }, // عنوان الخطوة التالية المقترحة
    relatedCourseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  },
  { timestamps: true }
);

RoadmapSchema.index({ order: 1 });

module.exports = mongoose.model('Roadmap', RoadmapSchema);
