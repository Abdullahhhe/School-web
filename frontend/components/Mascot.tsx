export default function Mascot({ size = 'text-6xl', emoji = '🤖' }: { size?: string; emoji?: string }) {
  return (
    <div className={`animate-float select-none ${size}`} aria-hidden>
      {emoji}
    </div>
  );
}
