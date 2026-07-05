'use client';

import { motion } from 'framer-motion';

// شريط تقدّم على شكل "جدار طابوق يُبنى تدريجيًا" بدل الشريط التقليدي
export default function ProgressBar({
  percent,
  color = 'bg-brick',
  label,
}: {
  percent: number;
  color?: string;
  label?: string;
}) {
  const totalBricks = 10;
  const filled = Math.round((percent / 100) * totalBricks);

  return (
    <div>
      {label && (
        <div className="mb-1 flex items-center justify-between text-xs font-display text-ink/70">
          <span>{label}</span>
          <span>{percent}%</span>
        </div>
      )}
      <div className="flex gap-1 rounded-lg bg-blueprint-line/40 p-1" dir="ltr">
        {Array.from({ length: totalBricks }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: i < filled ? 1 : 0.3 }}
            transition={{ delay: i * 0.03 }}
            className={`h-4 flex-1 rounded-sm ${i < filled ? color : 'bg-white/70'}`}
          />
        ))}
      </div>
    </div>
  );
}
