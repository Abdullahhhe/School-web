import type { Track } from '@/lib/types';

export const trackMeta: Record<
  Track,
  { label: string; icon: string; color: string; darkColor: string; textColor: string }
> = {
  intro: { label: 'مقدمة', icon: '🚀', color: 'bg-sun', darkColor: 'bg-sun-dark', textColor: 'text-ink' },
  html: { label: 'HTML', icon: '🧱', color: 'bg-brick', darkColor: 'bg-brick-dark', textColor: 'text-white' },
  css: { label: 'CSS', icon: '🎨', color: 'bg-leaf', darkColor: 'bg-leaf-dark', textColor: 'text-white' },
  javascript: { label: 'JavaScript', icon: '⚡', color: 'bg-grape', darkColor: 'bg-grape-dark', textColor: 'text-white' },
  project: { label: 'المشروع النهائي', icon: '🏆', color: 'bg-blueprint-deep', darkColor: 'bg-blueprint-deeper', textColor: 'text-white' },
};
