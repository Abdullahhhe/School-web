'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchProgress, getSessionUser } from '@/lib/api';
import type { User } from '@/lib/types';
import ProgressBar from '@/components/ProgressBar';

export default function ParentPage() {
  const [user, setUser] = useState<User | null>(null);
  const [reportsEnabled, setReportsEnabled] = useState(true);

  useEffect(() => {
    const sessionUser = getSessionUser();
    setUser(sessionUser);
    if (sessionUser) {
      fetchProgress(sessionUser._id).then((fresh) => {
        if (fresh) setUser(fresh);
      });
    }
  }, []);

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="mb-3 font-display text-2xl text-ink">وضع ولي الأمر 👨‍👩‍👧</h1>
        <p className="mb-6 text-ink/70">
          سجّل دخول طفلك أولًا من نفس الجهاز، ثم عُد إلى هذه الصفحة لمتابعة تقدّمه.
        </p>
        <Link
          href="/profile"
          className="rounded-full bg-grape px-6 py-2.5 font-display text-white shadow-brick brick-press"
        >
          الذهاب لتسجيل الدخول
        </Link>
      </div>
    );
  }

  const overall = Math.round(
    (user.progress.html + user.progress.css + user.progress.js + user.progress.project) / 4
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-1 font-display text-2xl text-ink">وضع ولي الأمر 👨‍👩‍👧</h1>
      <p className="mb-8 text-ink/60">
        تقرير متابعة لـ <span className="font-display text-ink">{user.name}</span> {user.avatar}
      </p>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-block border-2 border-blueprint-line bg-white p-4 text-center">
          <p className="font-display text-3xl text-brick">{overall}%</p>
          <p className="text-sm text-ink/60">التقدّم الكلي</p>
        </div>
        <div className="rounded-block border-2 border-blueprint-line bg-white p-4 text-center">
          <p className="font-display text-3xl text-grape-dark">{user.completedLessons.length}</p>
          <p className="text-sm text-ink/60">دروس مكتملة</p>
        </div>
        <div className="rounded-block border-2 border-blueprint-line bg-white p-4 text-center">
          <p className="font-display text-3xl text-sun-dark">{user.badges.length}</p>
          <p className="text-sm text-ink/60">شارات محقّقة</p>
        </div>
      </div>

      <div className="mb-6 space-y-4 rounded-block border-2 border-blueprint-line bg-white p-6">
        <h2 className="font-display text-lg text-ink">التقدّم حسب المسار</h2>
        <ProgressBar percent={user.progress.html} color="bg-brick" label="HTML 🧱" />
        <ProgressBar percent={user.progress.css} color="bg-leaf" label="CSS 🎨" />
        <ProgressBar percent={user.progress.js} color="bg-grape" label="JavaScript ⚡" />
        <ProgressBar percent={user.progress.project} color="bg-sun" label="المشروع النهائي 🏆" />
      </div>

      <div className="rounded-block border-2 border-blueprint-line bg-white p-6">
        <h2 className="mb-3 font-display text-lg text-ink">إعدادات الإشعارات</h2>
        <label className="flex items-center justify-between">
          <span className="text-sm text-ink/70">إرسال ملخّص أسبوعي عبر البريد</span>
          <input
            type="checkbox"
            checked={reportsEnabled}
            onChange={(e) => setReportsEnabled(e.target.checked)}
            className="h-5 w-5 accent-leaf"
          />
        </label>
        <p className="mt-2 text-xs text-ink/40">
          * هذا الإعداد تجريبي في الواجهة الحالية؛ لتفعيله فعليًا، أضف Endpoint خاص به في الخادم (مثل
          PATCH /users/:id/settings) وربطه بمهمة Cron لإرسال البريد.
        </p>
      </div>
    </div>
  );
}
