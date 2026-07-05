const express = require('express');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const admin = require('../controllers/adminController');

const router = express.Router();

// كل مسارات لوحة التحكم تتطلب تسجيل دخول + صلاحية مدير
router.use(requireAuth, requireAdmin);

router.get('/stats', admin.getStats);

// الدروس
router.get('/courses', admin.listCourses);
router.get('/courses/:id', admin.getCourse);
router.post('/courses', admin.createCourse);
router.put('/courses/:id', admin.updateCourse);
router.delete('/courses/:id', admin.deleteCourse);

// خريطة الطريق
router.get('/roadmap', admin.listRoadmap);
router.post('/roadmap', admin.createRoadmapStep);
router.put('/roadmap/:id', admin.updateRoadmapStep);
router.delete('/roadmap/:id', admin.deleteRoadmapStep);

// المستخدمون
router.get('/users', admin.listUsers);
router.get('/users/:id', admin.getUser);
router.put('/users/:id', admin.updateUser);
router.delete('/users/:id', admin.deleteUser);

module.exports = router;
