const Roadmap = require('../models/Roadmap');

// GET /roadmap
exports.getRoadmap = async (_req, res) => {
  try {
    const steps = await Roadmap.find().sort({ order: 1 });
    res.json(steps);
  } catch (err) {
    res.status(500).json({ message: 'تعذّر تحميل خريطة الطريق', error: err.message });
  }
};
