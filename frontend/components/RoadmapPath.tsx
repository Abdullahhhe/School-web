'use client';

import { motion } from 'framer-motion';
import type { RoadmapStep } from '@/lib/types';
import { trackMeta } from '@/lib/trackMeta';

export default function RoadmapPath({ steps, doneTracks }: { steps: RoadmapStep[]; doneTracks: Set<string> }) {
  return (
    <ol className="relative mx-auto max-w-2xl">
      {/* الخط المتعرّج الواصل بين المحطات */}
      <div
        className="absolute right-6 top-2 bottom-2 w-1 rounded-full bg-blueprint-line md:right-1/2"
        aria-hidden
      />
      {steps.map((step, i) => {
        const meta = trackMeta[step.track];
        const done = doneTracks.has(step.track);
        const alignRight = i % 2 === 0;

        return (
          <motion.li
            key={step._id}
            initial={{ opacity: 0, x: alignRight ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`relative mb-8 flex ${alignRight ? 'md:justify-start' : 'md:justify-end'} pr-16 md:pr-0`}
          >
            <span
              className={`absolute right-2.5 top-1 z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-display text-white shadow-brick md:right-1/2 md:-mr-4 ${
                done ? 'bg-leaf' : meta.color
              }`}
            >
              {done ? '✓' : i + 1}
            </span>

            <div
              className={`w-full rounded-block border-2 border-blueprint-line bg-white p-4 shadow-sm md:w-[44%]`}
            >
              <div className="mb-1 flex items-center gap-2">
                <span className="text-xl">{step.icon}</span>
                <h3 className="font-display text-base text-ink">{step.title}</h3>
              </div>
              <p className="text-sm text-ink/70">{step.description}</p>
              <p className="mt-2 text-xs font-display text-ink/50">⏩ الخطوة التالية: {step.nextStep}</p>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
