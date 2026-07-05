import Mascot from '@/components/Mascot';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 text-center">
      <Mascot size="text-6xl" />
      <h1 className="mt-4 mb-4 font-display text-3xl text-ink">عن ورشة الكود الصغيرة</h1>
      <p className="mb-6 text-lg text-ink/70">
        نؤمن أن كل طفل يمكنه أن يبني شيئًا بنفسه على الإنترنت. منصتنا مجانية بالكامل، وتُعلّم الأطفال
        أساسيات HTML وCSS وJavaScript من خلال دروس قصيرة وتمارين مباشرة وشارات تحفّزهم خطوة بخطوة.
      </p>

      <div className="grid gap-4 text-right sm:grid-cols-2">
        {[
          { icon: '🧱', text: 'محتوى مبسّط مبني على أمثلة من عالم الأطفال.' },
          { icon: '🧑‍💻', text: 'محرر كود تفاعلي مباشر داخل المتصفح.' },
          { icon: '🏅', text: 'نظام شارات ونقاط يحفّز الاستمرار.' },
          { icon: '👨‍👩‍👧', text: 'وضع خاص لولي الأمر لمتابعة التقدّم.' },
        ].map((item) => (
          <div key={item.text} className="flex items-start gap-3 rounded-block border-2 border-blueprint-line bg-white p-4">
            <span className="text-2xl">{item.icon}</span>
            <p className="text-sm text-ink/70">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
