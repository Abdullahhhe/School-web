'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

function parseVideo(url: string): { type: 'youtube' | 'vimeo' | 'file' | 'unknown'; embedUrl?: string; id?: string } {
  if (!url) return { type: 'unknown' };

  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
  if (yt) {
    const id = yt[1];
    return { type: 'youtube', id, embedUrl: `https://www.youtube.com/embed/${id}?rel=0` };
  }

  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) {
    return { type: 'vimeo', id: vm[1], embedUrl: `https://player.vimeo.com/video/${vm[1]}` };
  }

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { type: 'file' };
  }

  return { type: 'unknown' };
}

export default function VideoPlayer({ url, title }: { url: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const info = parseVideo(url);

  if (info.type === 'unknown') {
    return (
      <div className="rounded-block border-2 border-blueprint-line bg-blueprint-deep p-6 text-center text-blueprint-paper">
        <p className="mb-1 font-display">🎬 فيديو الدرس غير متاح حاليًا</p>
        <p className="text-xs text-blueprint-paper/60">سيتم إضافته قريبًا!</p>
      </div>
    );
  }

  // فيديو ملف مباشر (mp4 إلخ)
  if (info.type === 'file') {
    return (
      <div className="overflow-hidden rounded-block border-2 border-blueprint-deep bg-black shadow-card">
        <video controls preload="metadata" className="aspect-video w-full" title={title}>
          <source src={url} />
          متصفحك لا يدعم تشغيل الفيديو.
        </video>
      </div>
    );
  }

  // يوتيوب / فيميو: نعرض غلافًا جذابًا أولًا، ونحمّل الـ iframe فقط عند الضغط (أسرع وأخف)
  const thumbnail =
    info.type === 'youtube' && info.id ? `https://img.youtube.com/vi/${info.id}/hqdefault.jpg` : null;

  return (
    <div className="overflow-hidden rounded-block border-2 border-blueprint-deep bg-black shadow-card">
      <div className="relative aspect-video w-full">
        {playing ? (
          <iframe
            src={`${info.embedUrl}&autoplay=1`}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <motion.button
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden"
            whileTap={{ scale: 0.98 }}
          >
            {thumbnail ? (
              <img src={thumbnail} alt={title} className="h-full w-full object-cover opacity-80 transition group-hover:opacity-100" />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-grape via-sky to-brick" />
            )}
            <div className="absolute inset-0 bg-ink/30 transition group-hover:bg-ink/20" />
            <motion.span
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl text-brick shadow-glow sm:h-20 sm:w-20"
            >
              ▶️
            </motion.span>
            <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 font-display text-xs text-ink">
              اضغط للمشاهدة 🎬
            </span>
          </motion.button>
        )}
      </div>
    </div>
  );
}
