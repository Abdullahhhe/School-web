'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeEditor from '@/components/CodeEditor';
import type { Exercise } from '@/lib/types';

function buildPreviewDoc(code: string) {
  return `<!DOCTYPE html>
<html dir="ltr" lang="ar">
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: 'Segoe UI', Tahoma, sans-serif; padding: 16px; color: #1F2A44; }
      button { cursor: pointer; }
    </style>
  </head>
  <body>
    ${code}
  </body>
</html>`;
}

const confettiEmojis = ['🎉', '✨', '🌟', '🎊', '⭐', '🥳'];

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        emoji: confettiEmojis[i % confettiEmojis.length],
        x: (Math.random() - 0.5) * 240,
        delay: Math.random() * 0.15,
        rotate: (Math.random() - 0.5) * 180,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 0.6 }}
          animate={{ opacity: 0, y: 160, x: p.x, rotate: p.rotate, scale: 1.1 }}
          transition={{ duration: 1.1, delay: p.delay, ease: 'easeOut' }}
          className="absolute top-4 text-2xl"
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  );
}

export default function ExercisePlayer({
  exercise,
  onSuccess,
  alreadyDone,
}: {
  exercise: Exercise;
  onSuccess?: (exerciseId: string) => void;
  alreadyDone?: boolean;
}) {
  const [code, setCode] = useState(exercise.starterCode);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>(
    alreadyDone ? 'success' : 'idle'
  );
  const [showHint, setShowHint] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const previewDoc = useMemo(() => buildPreviewDoc(code), [code]);

  function checkAnswer() {
    try {
      const regex = new RegExp(exercise.checkPattern, exercise.checkFlags || 'i');
      if (regex.test(code)) {
        const firstTime = status !== 'success';
        setStatus('success');
        if (firstTime) {
          setCelebrate(true);
          setTimeout(() => setCelebrate(false), 1300);
        }
        onSuccess?.(exercise.exerciseId);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="relative overflow-hidden rounded-block border-2 border-blueprint-line bg-white p-4">
      <AnimatePresence>{celebrate && <Confetti />}</AnimatePresence>

      <div className="mb-3 flex items-center justify-between">
        <h4 className="font-display text-base text-ink">🧩 {exercise.title}</h4>
        {status === 'success' && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="rounded-full bg-leaf px-3 py-1 text-xs font-display text-white"
          >
            مكتمل ✓
          </motion.span>
        )}
      </div>
      <p className="mb-3 text-sm text-ink/80">{exercise.instructions}</p>

      <div className="grid gap-3 md:grid-cols-2">
        <CodeEditor value={code} onChange={setCode} language={exercise.language} />
        <iframe
          title={`معاينة - ${exercise.title}`}
          srcDoc={previewDoc}
          sandbox="allow-scripts"
          className="h-[260px] w-full rounded-block border-2 border-blueprint-line bg-white"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          onClick={checkAnswer}
          className="rounded-full bg-leaf px-5 py-2 font-display text-sm text-white shadow-brick brick-press"
        >
          تحقق من الحل ✅
        </motion.button>
        {exercise.hint && (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowHint((s) => !s)}
            className="rounded-full border-2 border-sun px-4 py-2 font-display text-sm text-ink"
          >
            {showHint ? 'إخفاء التلميح' : 'تلميح 💡'}
          </motion.button>
        )}
      </div>

      <AnimatePresence>
        {showHint && exercise.hint && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 rounded-xl bg-sun/20 p-3 text-sm text-ink/80"
          >
            💡 {exercise.hint}
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {status === 'success' && (
          <motion.p
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="mt-3 rounded-xl bg-leaf/20 p-3 text-center font-display text-sm text-leaf-dark"
          >
            {exercise.successMessage}
          </motion.p>
        )}
        {status === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-xl bg-brick/15 p-3 text-center font-display text-sm text-brick-dark"
          >
            ليس بعد! جرّب مرة أخرى 🙂 يمكنك استخدام زر التلميح للمساعدة.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
