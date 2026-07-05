'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { fetchCourses, getSessionUser } from '@/lib/api';
import CourseCard from '@/components/CourseCard';
import type { Course } from '@/lib/types';
import { trackMeta } from '@/lib/trackMeta';

const levelTitles: Record<number, string> = {
  0: 'المستوى 0 — مقدمة',
  1: 'المستوى 1 — HTML',
  2: 'المستوى 2 — CSS',
  3: 'المستوى 3 — JavaScript',
  4: 'المستوى 4 — المشروع النهائي',
};

export default function CoursesPage() {
  return (
    <Suspense fallback={<p className="py-10 text-center text-ink/50">جاري التحميل... ⏳</p>}>
      <CoursesContent />
    </Suspense>
  );
}

function CoursesContent() {
  const searchParams = useSearchParams();
  const track = searchParams.get('track') || undefined;

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    setLoading(true);
    fetchCourses(track).then((data) => {
      setCourses(data);
      setLoading(false);
    });
    const user = getSessionUser();
    if (user) setCompletedIds(user.completedLessons || []);
  }, [track]);

  const levels = Array.from(new Set(courses.map((c) => c.level))).sort((a, b) => a - b);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-2 text-center font-display text-3xl text-ink">الدروس 📚</h1>
      <p className="mb-8 text-center text-ink/70">
        {track ? `مسار ${trackMeta[track as keyof typeof trackMeta]?.label}` : 'اختر درسًا وابدأ البناء!'}
      </p>

      {loading && <p className="text-center text-ink/50">جاري التحميل... ⏳</p>}

      {!loading &&
        levels.map((level) => (
          <div key={level} className="mb-10">
            <h2 className="mb-4 inline-block rounded-full bg-blueprint-deep px-4 py-1.5 font-display text-sm text-white">
              {levelTitles[level] || `المستوى ${level}`}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses
                .filter((c) => c.level === level)
                .map((course) => (
                  <CourseCard key={course._id} course={course} done={completedIds.includes(course._id)} />
                ))}
            </div>
          </div>
        ))}

      {!loading && courses.length === 0 && (
        <p className="text-center text-ink/50">لا توجد دروس في هذا المسار حاليًا.</p>
      )}
    </div>
  );
}
