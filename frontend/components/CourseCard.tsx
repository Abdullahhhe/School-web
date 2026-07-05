'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Course } from '@/lib/types';
import { trackMeta } from '@/lib/trackMeta';

export default function CourseCard({ course, done }: { course: Course; done?: boolean }) {
  const meta = trackMeta[course.track];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <Link
        href={`/course/${course._id}`}
        className={`group relative block rounded-block border-2 border-blueprint-line bg-white p-5 shadow-brick brick-press hover:-translate-y-0.5 ${
          done ? 'ring-4 ring-leaf/50' : ''
        }`}
      >
        {done && (
          <span className="absolute -top-3 -right-3 rounded-full bg-leaf px-2 py-1 text-xs text-white shadow-brick">
            ✓ مكتمل
          </span>
        )}
        <div className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${meta.color} text-2xl`}>
          {meta.icon}
        </div>
        <h3 className="mb-1 font-display text-lg text-ink">{course.title}</h3>
        <p className="mb-3 text-sm text-ink/70">{course.description}</p>
        <div className="flex items-center justify-between text-xs text-ink/60">
          <span>⏱️ {course.estimatedMinutes} دقائق</span>
          <span className={`rounded-full px-2 py-1 font-display ${meta.color} ${meta.textColor}`}>
            {meta.label}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
