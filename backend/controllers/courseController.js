const Course = require('../models/Course');

// GET /courses?track=html
exports.getCourses = async (req, res) => {
  try {
    const { track } = req.query;
    const filter = track ? { track } : {};
    const courses = await Course.find(filter)
      .sort({ track: 1, order: 1 })
      .select('-exercises.checkPattern'); // لا نُرسل منطق التصحيح الكامل في القائمة
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'تعذّر تحميل الدروس', error: err.message });
  }
};

// GET /course/:id
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'الدرس غير موجود' });
    res.json(course);
  } catch (err) {
    res.status(400).json({ message: 'معرّف الدرس غير صالح', error: err.message });
  }
};
