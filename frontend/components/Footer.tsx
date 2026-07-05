export default function Footer() {
  return (
    <footer className="mt-16 border-t-4 border-blueprint-line bg-blueprint-deep py-8 text-blueprint-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 text-center">
        <p className="font-display text-lg">🧰 ورشة الكود الصغيرة</p>
        <p className="max-w-md text-sm text-blueprint-paper/80">
          منصة مجانية تساعد الأطفال على بناء أول موقع لهم بأنفسهم، طابوقة بعد طابوقة.
        </p>
        <p className="text-xs text-blueprint-paper/60">
          صُنعت بـ Next.js و Tailwind و Node.js و MongoDB — مفتوحة للتعلّم والتطوير 💙
        </p>
      </div>
    </footer>
  );
}
