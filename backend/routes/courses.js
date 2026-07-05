const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { getCourses, getCourseById } = require('../controllers/courseController');

const router = express.Router();

// GET /courses -> القائمة (لا تحتاج تسجيل دخول، محتوى عام)
router.get('/', getCourses);

// GET /course/:id أو /courses/:id -> تفاصيل درس واحد
router.get('/:id', getCourseById);

module.exports = router;
