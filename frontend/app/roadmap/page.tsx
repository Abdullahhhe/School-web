'use client';

import { useEffect, useState } from 'react';
import { fetchRoadmap, getSessionUser } from '@/lib/api';
import RoadmapPath from '@/components/RoadmapPath';
import type { RoadmapStep } from '@/lib/types';

export default function RoadmapPage() {
  const [steps, setSteps] = useState<RoadmapStep[]>([]);
  const [doneTracks, setDoneTracks] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoadmap().then((data) => {
      setSteps(data.sort((a, b) => a.order - b.order));
      setLoading(false);
    });

    const user = getSessionUser();
    if (user) {
      const done = new Set<string>();
      if (user.progress.html === 100) done.add('html');
      if (user.progress.css === 100) done.add('css');
      if (user.progress.js === 100) done.add('javascript');
      if (user.progress.project === 100) done.add('project');
      if (user.badges.some((b) => b.id === 'intro-2')) done.add('intro');
      setDoneTracks(done);
    }
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-2 text-center font-display text-3xl text-ink">خريطة الطريق 🗺️</h1>
      <p className="mb-10 text-center text-ink/70">رحلتك لتصبح مبرمجًا صغيرًا، خطوة بخطوة</p>

      {loading ? (
        <p className="text-center text-ink/50">جاري التحميل... ⏳</p>
      ) : (
        <RoadmapPath steps={steps} doneTracks={doneTracks} />
      )}
    </div>
  );
}
