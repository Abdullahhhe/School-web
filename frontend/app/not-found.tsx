'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Mascot from '@/components/Mascot';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-blueprint-paper px-4 py-20">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(#D9E2FB 1px, transparent 1px), linear-gradient(90deg, #D9E2FB 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -top-10 right-10 h-72 w-72 animate-blob rounded-full bg-grape/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 animate-blob rounded-full bg-sky/20 blur-3xl [animation-delay:2s]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 flex max-w-md flex-col items-center text-center"
      >
        <Mascot size="text-7xl" emoji="🧭" />

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-4 font-display text-6xl text-ink sm:text-7xl"
        >
          <span className="gradient-text">404</span>
        </motion.h1>

        <h2 className="mt-2 font-display text-xl text-ink sm:text-2xl">
          هذه الصفحة طارت من الخريطة! 🚀
        </h2>
        <p className="mt-3 text-sm text-ink/70 sm:text-base">
          يبدو إنك تهت بين الطابوقات 🧱، لا تقلق، خل نرجعك لمسار التعلّم الصحيح.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/"
              className="block rounded-full bg-cta-gradient bg-200% bg-[length:200%_200%] px-6 py-3 font-display text-white shadow-glow animate-gradient-x"
            >
              العودة للرئيسية 🏠
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/courses"
              className="block rounded-full border-2 border-blueprint-deep px-6 py-3 font-display text-blueprint-deep"
            >
              تصفح الدروس 📚
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
