const Course = require('../models/Course');
const Roadmap = require('../models/Roadmap');
const User = require('../models/User');

/* ===================== لوحة المعلومات (Dashboard stats) ===================== */
// GET /admin/stats
exports.getStats = async (_req, res) => {
  try {
    const [courseCount, roadmapCount, userCount, adminCount] = await Promise.all([
      Course.countDocuments(),
      Roadmap.countDocuments(),
      User.countDocuments(),
      User.countDocuments({ role: 'admin' }),
    ]);
    res.json({ courseCount, roadmapCount, userCount, adminCount });
  } catch (err) {
    res.status(500).json({ message: 'تعذّر تحميل الإحصائيات', error: err.message });
  }
};

/* ===================== الدروس (Courses) — CRUD كامل ===================== */
// GET /admin/courses
exports.listCourses = async (_req, res) => {
  try {
    const courses = await Course.find().sort({ track: 1, order: 1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'تعذّر تحميل الدروس', error: err.message });
  }
};

// GET /admin/courses/:id
exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'الدرس غير موجود' });
    res.json(course);
  } catch (err) {
    res.status(400).json({ message: 'معرّف غير صالح', error: err.message });
  }
};

// POST /admin/courses
exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ message: 'تعذّر إنشاء الدرس', error: err.message });
  }
};

// PUT /admin/courses/:id
exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) return res.status(404).json({ message: 'الدرس غير موجود' });
    res.json(course);
  } catch (err) {
    res.status(400).json({ message: 'تعذّر تحديث الدرس', error: err.message });
  }
};

// DELETE /admin/courses/:id
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: 'الدرس غير موجود' });
    res.json({ message: 'تم حذف الدرس بنجاح' });
  } catch (err) {
    res.status(400).json({ message: 'تعذّر حذف الدرس', error: err.message });
  }
};

/* ===================== خريطة الطريق (Roadmap) — CRUD كامل ===================== */
// GET /admin/roadmap
exports.listRoadmap = async (_req, res) => {
  try {
    const steps = await Roadmap.find().sort({ order: 1 });
    res.json(steps);
  } catch (err) {
    res.status(500).json({ message: 'تعذّر تحميل خريطة الطريق', error: err.message });
  }
};

// POST /admin/roadmap
exports.createRoadmapStep = async (req, res) => {
  try {
    const step = await Roadmap.create(req.body);
    res.status(201).json(step);
  } catch (err) {
    res.status(400).json({ message: 'تعذّر إنشاء الخطوة', error: err.message });
  }
};

// PUT /admin/roadmap/:id
exports.updateRoadmapStep = async (req, res) => {
  try {
    const step = await Roadmap.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!step) return res.status(404).json({ message: 'الخطوة غير موجودة' });
    res.json(step);
  } catch (err) {
    res.status(400).json({ message: 'تعذّر تحديث الخطوة', error: err.message });
  }
};

// DELETE /admin/roadmap/:id
exports.deleteRoadmapStep = async (req, res) => {
  try {
    const step = await Roadmap.findByIdAndDelete(req.params.id);
    if (!step) return res.status(404).json({ message: 'الخطوة غير موجودة' });
    res.json({ message: 'تم حذف الخطوة بنجاح' });
  } catch (err) {
    res.status(400).json({ message: 'تعذّر حذف الخطوة', error: err.message });
  }
};

/* ===================== المستخدمون (Users) — عرض/تعديل/حذف ===================== */
// GET /admin/users
exports.listUsers = async (_req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'تعذّر تحميل المستخدمين', error: err.message });
  }
};

// GET /admin/users/:id
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'المستخدم غير موجود' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: 'معرّف غير صالح', error: err.message });
  }
};

// PUT /admin/users/:id (تعديل الدور، النقاط، الاسم...)
exports.updateUser = async (req, res) => {
  try {
    const allowed = (({ name, role, points, screenTimeLimitMinutes, weeklyReportEnabled }) => ({
      name,
      role,
      points,
      screenTimeLimitMinutes,
      weeklyReportEnabled,
    }))(req.body);

    Object.keys(allowed).forEach((k) => allowed[k] === undefined && delete allowed[k]);

    const user = await User.findByIdAndUpdate(req.params.id, allowed, {
      new: true,
      runValidators: true,
    });
    if (!user) return res.status(404).json({ message: 'المستخدم غير موجود' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: 'تعذّر تحديث المستخدم', error: err.message });
  }
};

// DELETE /admin/users/:id
exports.deleteUser = async (req, res) => {
  try {
    if (req.params.id === req.user.id) {
      return res.status(400).json({ message: 'لا يمكنك حذف حسابك الخاص' });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'المستخدم غير موجود' });
    res.json({ message: 'تم حذف المستخدم بنجاح' });
  } catch (err) {
    res.status(400).json({ message: 'تعذّر حذف المستخدم', error: err.message });
  }
};
