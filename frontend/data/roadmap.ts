import { RoadmapStep } from '@/lib/types';

export const localRoadmap: RoadmapStep[] = [
  {
    _id: 'road-1',
    title: 'ابدأ رحلتك',
    description: 'تعرّف على عالم الإنترنت والمتصفح والبرمجة بخطوات سهلة.',
    track: 'intro',
    order: 1,
    icon: '🚀',
    nextStep: 'تعلّم وسوم HTML الأساسية',
  },
  {
    _id: 'road-2',
    title: 'بناء الصفحات بـ HTML',
    description: 'تعلّم كتابة العناوين والفقرات والصور والروابط والقوائم.',
    track: 'html',
    order: 2,
    icon: '🧱',
    nextStep: 'تلوين وتزيين الصفحة بـ CSS',
  },
  {
    _id: 'road-3',
    title: 'التصميم بـ CSS',
    description: 'أضف الألوان والمسافات والحدود، وصمّم بطاقتك الشخصية.',
    track: 'css',
    order: 3,
    icon: '🎨',
    nextStep: 'تعلّم البرمجة المنطقية بـ JavaScript',
  },
  {
    _id: 'road-4',
    title: 'البرمجة بـ JavaScript',
    description: 'تعلّم المتغيرات والشروط والحلقات وصنع تفاعلات حقيقية.',
    track: 'javascript',
    order: 4,
    icon: '⚡',
    nextStep: 'بناء مشروعك النهائي',
  },
  {
    _id: 'road-5',
    title: 'مشروعك النهائي',
    description: 'وظّف كل مهاراتك لبناء موقعك الشخصي الأول الكامل.',
    track: 'project',
    order: 5,
    icon: '🏆',
    nextStep: 'تهانينا، أنت مبرمج صغير الآن!',
  },
];
