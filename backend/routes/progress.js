const express = require('express');
const { requireAuth, requireSelfOrParent } = require('../middleware/auth');
const { updateProgress, getProgress } = require('../controllers/progressController');

const router = express.Router();

router.post('/update', requireAuth, updateProgress);
router.get('/:userId', requireAuth, requireSelfOrParent, getProgress);

module.exports = router;
