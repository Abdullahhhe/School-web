'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchCourseById, getSessionUser, updateProgress } from '@/lib/api';
import ExercisePlayer from '@/components/ExercisePlayer';
import ProgressBar from '@/components/ProgressBar';
import VideoPlayer from '@/components/VideoPlayer';
import type { Course } from '@/lib/types';
import { trackMeta } from '@/lib/trackMeta';

export default function CourseDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [doneExercises, setDoneExercises] = useState<string[]>([]);
  const [lessonComplete, setLessonComplete] = useState(false);

  useEffect(() => {
    fetchCourseById(params.id).then((data) => {
      setCourse(data);
      setLoading(false);
    });
    const user = getSessionUser();
    if (user) setDoneExercises(user.completedExercises || []);
  }, [params.id]);

  async function handleExerciseSuccess(exerciseId: string) {
    setDoneExercises((prev) => (prev.includes(exerciseId) ? prev : [...prev, exerciseId]));

    const user = getSessionUser();
    if (!user || !course) return; // وضع تجريبي بدون تسجيل دخول: لا يُحفظ التقدّم

    const { data } = await updateProgress({ userId: user._id, courseId: course._id, exerciseId });
    if (data?.leveledUp) setLessonComplete(true);
  }

  if (loading) return <p className="py-16 text-center text-ink/50">جاري التحميل... ⏳</p>;
  if (!course)
    return (
      <div className="py-16 text-center">
        <p className="mb-4 text-ink/70">عذرًا، لم نجد هذا الدرس.</p>
        <Link href="/courses" className="font-display text-brick">
          العودة إلى الدروس →
        </Link>
      </div>
    );

  const meta = trackMeta[course.track];
  const allDone = course.exercises.every((ex) => doneExercises.includes(ex.exerciseId));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link href="/courses" className="mb-4 inline-block font-display text-sm text-ink/60">
        ← كل الدروس
      </Link>

      <div className="mb-6 rounded-block border-2 border-blueprint-line bg-white p-6">
        <div className="mb-3 flex items-center gap-3">
          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${meta.color}`}>
            {meta.icon}
          </span>
          <div>
            <h1 className="font-display text-2xl text-ink">{course.title}</h1>
            <p className="text-xs text-ink/50">
              {meta.label} · ⏱️ {course.estimatedMinutes} دقائق
            </p>
          </div>
        </div>
        <p className="text-ink/80">{course.description}</p>
      </div>

      {course.videoUrl && (
        <div className="mb-6">
          <p className="mb-2 font-display text-sm text-ink/70">🎬 فيديو شرح الدرس</p>
          <VideoPlayer url={course.videoUrl} title={course.title} />
        </div>
      )}

      <div className="mb-8 rounded-block border-2 border-blueprint-line bg-white p-6">
        <h2 className="mb-2 font-display text-lg text-ink">📖 الشرح</h2>
        <p className="leading-relaxed text-ink/80">{course.content}</p>
      </div>

      {course.exercises.length > 0 && (
        <div className="space-y-6">
          <h2 className="font-display text-lg text-ink">🧪 التمارين التفاعلية</h2>
          {course.exercises.map((exercise) => (
            <ExercisePlayer
              key={exercise.exerciseId}
              exercise={exercise}
              onSuccess={handleExerciseSuccess}
              alreadyDone={doneExercises.includes(exercise.exerciseId)}
            />
          ))}
        </div>
      )}

      {allDone && course.badgeOnComplete && (
        <div className="mt-8 rounded-block border-2 border-sun bg-sun/15 p-6 text-center">
          <p className="mb-2 text-4xl">{course.badgeOnComplete.icon}</p>
          <p className="font-display text-lg text-ink">حصلت على شارة: {course.badgeOnComplete.title}</p>
          <button
            onClick={() => router.push('/courses')}
            className="mt-4 rounded-full bg-brick px-5 py-2 font-display text-sm text-white shadow-brick brick-press"
          >
            الدرس التالي →
          </button>
        </div>
      )}
    </div>
  );
}
