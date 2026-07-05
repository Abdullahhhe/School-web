'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Mascot from '@/components/Mascot';
import { trackMeta } from '@/lib/trackMeta';

const floatingTags = [
  { text: '<h1>', top: '12%', right: '8%', delay: 0 },
  { text: '{ }', top: '65%', right: '5%', delay: 1 },
  { text: '<div>', top: '20%', right: '78%', delay: 0.5 },
  { text: 'color: 🎨', top: '70%', right: '75%', delay: 1.5 },
  { text: 'onClick()', top: '5%', right: '45%', delay: 0.8 },
];

const tracks: { track: 'html' | 'css' | 'javascript' | 'project'; desc: string }[] = [
  { track: 'html', desc: 'تعلّم بناء هيكل الصفحة بالعناوين والفقرات والصور.' },
  { track: 'css', desc: 'لوّن، رتّب، وزيّن موقعك حتى يصبح جميلًا.' },
  { track: 'javascript', desc: 'اجعل موقعك يتفاعل ويستجيب للضغطات.' },
  { track: 'project', desc: 'اجمع كل ما تعلمته في مشروعك الشخصي الأول.' },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function HomePage() {
  return (
    <div>
      {/* القسم الرئيسي: تدرّجات لونية ناعمة وفقاعات متحركة */}
      <section className="relative overflow-hidden bg-blueprint-paper bg-hero-glow py-20">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(#D9E2FB 1px, transparent 1px), linear-gradient(90deg, #D9E2FB 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden
        />

        {/* فقاعات متحركة في الخلفية */}
        <div className="pointer-events-none absolute -top-10 right-10 h-72 w-72 animate-blob rounded-full bg-grape/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 animate-blob rounded-full bg-sky/20 blur-3xl [animation-delay:2s]" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 h-56 w-56 animate-blob rounded-full bg-brick/20 blur-3xl [animation-delay:4s]" />

        {floatingTags.map((tag, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: tag.delay * 0.3, duration: 0.6 }}
            className="animate-float absolute hidden rounded-xl border-2 border-blueprint-line bg-white/90 px-3 py-1 font-display text-sm text-ink/70 shadow-sm backdrop-blur md:block"
            style={{ top: tag.top, right: tag.right, animationDelay: `${tag.delay}s` }}
          >
            {tag.text}
          </motion.span>
        ))}

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center"
        >
          <motion.div variants={item}>
            <Mascot size="text-7xl" />
          </motion.div>
          <motion.h1 variants={item} className="mt-4 font-display text-3xl text-ink sm:text-5xl">
            ابنِ موقعك الأول، <span className="gradient-text">طابوقة</span> بعد طابوقة 🧱
          </motion.h1>
          <motion.p variants={item} className="mt-4 max-w-xl text-base text-ink/70 sm:text-lg">
            منصة مجانية وممتعة تعلّم الأطفال كيف يصمّمون موقعهم الخاص باستخدام HTML وCSS وJavaScript،
            بدروس قصيرة وتمارين تفاعلية وشارات تحفّزهم على الاستمرار.
          </motion.p>
          <motion.div variants={item} className="mt-6 flex flex-wrap justify-center gap-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/courses"
                className="block rounded-full bg-cta-gradient bg-200% bg-[length:200%_200%] px-6 py-3 font-display text-white shadow-glow animate-gradient-x"
              >
                ابدأ التعلّم 🚀
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/roadmap"
                className="block rounded-full border-2 border-blueprint-deep px-6 py-3 font-display text-blueprint-deep"
              >
                شاهد خريطة الطريق 🗺️
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* المسارات الأربعة */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center font-display text-2xl text-ink"
        >
          مسارات التعلّم
        </motion.h2>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {tracks.map(({ track, desc }) => {
            const meta = trackMeta[track];
            return (
              <motion.div key={track} variants={item} whileHover={{ y: -6, scale: 1.02 }}>
                <Link
                  href={`/courses?track=${track}`}
                  className="group lift-card block rounded-block border-2 border-blueprint-line bg-white p-5 shadow-card"
                >
                  <div
                    className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${meta.color} text-2xl transition-transform group-hover:animate-wiggle`}
                  >
                    {meta.icon}
                  </div>
                  <h3 className="mb-1 font-display text-lg text-ink">{meta.label}</h3>
                  <p className="text-sm text-ink/70">{desc}</p>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* لماذا هذه المنصة */}
      <section className="relative overflow-hidden bg-blueprint-deep py-14 text-blueprint-paper">
        <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 animate-blob rounded-full bg-grape/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 animate-blob rounded-full bg-sky/30 blur-3xl [animation-delay:3s]" />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="relative mx-auto grid max-w-5xl gap-6 px-4 sm:grid-cols-3"
        >
          {[
            { icon: '🧑‍💻', title: 'تمارين مباشرة', text: 'يكتب الطفل الكود ويرى النتيجة فورًا أمامه.' },
            { icon: '🏅', title: 'شارات ومكافآت', text: 'كل درس مكتمل يمنح شارة تحفّز على الاستمرار.' },
            { icon: '👨‍👩‍👧', title: 'وضع ولي الأمر', text: 'تابع تقدّم طفلك بسهولة من لوحة مخصّصة.' },
          ].map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              whileHover={{ y: -4 }}
              className="rounded-block border-2 border-white/15 bg-white/5 p-5 text-center backdrop-blur"
            >
              <div className="mb-2 text-3xl">{f.icon}</div>
              <h3 className="mb-1 font-display text-lg">{f.title}</h3>
              <p className="text-sm text-blueprint-paper/75">{f.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
