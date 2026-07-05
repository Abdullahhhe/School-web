const User = require('../models/User');
const Course = require('../models/Course');

const TRACK_FIELD = { html: 'html', css: 'css', javascript: 'js', project: 'project' };

// POST /progress/update
// body: { userId, courseId, exerciseId? } -> يُحدّث نسبة التقدّم ويمنح الشارة عند إكمال الدرس
exports.updateProgress = async (req, res) => {
  try {
    const { userId, courseId, exerciseId } = req.body;
    if (!userId || !courseId) {
      return res.status(400).json({ message: 'userId و courseId مطلوبان' });
    }
    if (req.user.id !== userId) {
      return res.status(403).json({ message: 'لا يمكنك تحديث تقدّم طفل آخر' });
    }

    const [user, course] = await Promise.all([User.findById(userId), Course.findById(courseId)]);
    if (!user) return res.status(404).json({ message: 'المستخدم غير موجود' });
    if (!course) return res.status(404).json({ message: 'الدرس غير موجود' });

    let leveledUp = false;

    // تسجيل التمرين كمكتمل (إن وُجد)
    if (exerciseId && !user.completedExercises.includes(exerciseId)) {
      user.completedExercises.push(exerciseId);
      user.points += 10;
    }

    // إذا انتهت كل تمارين الدرس، يُعتبر الدرس مكتملًا
    const allExercisesDone = course.exercises.every((ex) =>
      user.completedExercises.includes(ex.exerciseId)
    );

    if (allExercisesDone && !user.completedLessons.includes(course._id)) {
      user.completedLessons.push(course._id);
      user.points += 25;
      leveledUp = true;

      // تحديث نسبة التقدّم للمسار بحساب عدد الدروس المكتملة من إجمالي دروس المسار
      const totalInTrack = await Course.countDocuments({ track: course.track });
      const doneInTrack = await Course.countDocuments({
        track: course.track,
        _id: { $in: user.completedLessons },
      });
      const field = TRACK_FIELD[course.track];
      if (field) {
        user.progress[field] = Math.round((doneInTrack / Math.max(totalInTrack, 1)) * 100);
      }

      // منح شارة إكمال الدرس إن وُجدت
      if (course.badgeOnComplete?.id && !user.badges.some((b) => b.id === course.badgeOnComplete.id)) {
        user.badges.push({
          id: course.badgeOnComplete.id,
          title: course.badgeOnComplete.title,
          icon: course.badgeOnComplete.icon || '⭐',
        });
      }

      // شارة إتمام المسار بالكامل
      if (field && user.progress[field] === 100) {
        const trackBadgeId = `track-${course.track}-complete`;
        if (!user.badges.some((b) => b.id === trackBadgeId)) {
          user.badges.push({
            id: trackBadgeId,
            title: `بطل ${course.track.toUpperCase()} 🏅`,
            icon: '🏆',
          });
        }
      }
    }

    await user.save();
    res.json({ progress: user.progress, points: user.points, badges: user.badges, leveledUp });
  } catch (err) {
    res.status(500).json({ message: 'تعذّر تحديث التقدّم', error: err.message });
  }
};

// GET /progress/:userId
exports.getProgress = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select(
      'name avatar progress points badges completedLessons completedExercises'
    );
    if (!user) return res.status(404).json({ message: 'المستخدم غير موجود' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: 'تعذّر تحميل التقدّم', error: err.message });
  }
};
