'use client';

import { motion } from 'framer-motion';
import type { Badge as BadgeType } from '@/lib/types';

export default function Badge({ badge }: { badge: BadgeType }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-2 rounded-2xl border-2 border-sun bg-sun/20 px-3 py-2 shadow-sm"
    >
      <span className="text-2xl">{badge.icon}</span>
      <span className="font-display text-sm text-ink">{badge.title}</span>
    </motion.div>
  );
}
