'use client';

import { useRef } from 'react';

type Lang = 'html' | 'css' | 'javascript';

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// تلوين كود بسيط جدًا (بدون أي مكتبات خارجية) — كافٍ لإعطاء إحساس "محرر حقيقي" للأطفال
function highlight(code: string, lang: Lang): string {
  const escaped = escapeHtml(code);

  if (lang === 'html') {
    return escaped
      .replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span style="color:#6A9955">$1</span>')
      .replace(/(&lt;\/?)([a-zA-Z0-9-]+)/g, '$1<span style="color:#569CD6">$2</span>')
      .replace(/([a-zA-Z-]+)(=)(&quot;.*?&quot;|".*?"|'.*?')/g, '<span style="color:#9CDCFE">$1</span>$2<span style="color:#CE9178">$3</span>')
      .replace(/(&gt;|&lt;\/|&lt;)/g, '<span style="color:#808080">$1</span>');
  }

  if (lang === 'css') {
    return escaped
      .replace(/(\/\*[\s\S]*?\*\/)/g, '<span style="color:#6A9955">$1</span>')
      .replace(/([.#]?[a-zA-Z0-9_-]+)(\s*\{)/g, '<span style="color:#D7BA7D">$1</span>$2')
      .replace(/([a-zA-Z-]+)(\s*:)/g, '<span style="color:#9CDCFE">$1</span>$2')
      .replace(/(:\s*)([^;{}]+)(;)/g, '$1<span style="color:#CE9178">$2</span>$3');
  }

  // javascript
  const keywords =
    /\b(const|let|var|function|return|if|else|for|while|new|class|this|true|false|null|undefined|document|window|addEventListener|console)\b/g;
  return escaped
    .replace(/(\/\/.*$)/gm, '<span style="color:#6A9955">$1</span>')
    .replace(/(&quot;.*?&quot;|".*?"|'.*?'|`.*?`)/g, '<span style="color:#CE9178">$1</span>')
    .replace(keywords, '<span style="color:#569CD6">$1</span>')
    .replace(/\b(\d+)\b/g, '<span style="color:#B5CEA8">$1</span>');
}

export default function CodeEditor({
  value,
  onChange,
  language = 'html',
  height = '260px',
}: {
  value: string;
  onChange: (value: string) => void;
  language?: Lang;
  height?: string;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const lineCount = value.split('\n').length;

  function syncScroll() {
    if (textareaRef.current && preRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const newValue = value.slice(0, start) + '  ' + value.slice(end);
      onChange(newValue);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2;
      });
    }
  }

  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-block border-2 border-blueprint-deep bg-[#1e1e2e] shadow-card"
      style={{ height }}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#15151f] px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="mr-2 font-display text-[10px] text-white/40">
          {language === 'javascript' ? 'script.js' : language === 'css' ? 'style.css' : 'index.html'}
        </span>
      </div>
      <div className="relative flex font-mono text-[14px] leading-[1.5]" style={{ height: 'calc(100% - 28px)' }}>
        {/* أرقام الأسطر */}
        <div
          aria-hidden
          className="select-none overflow-hidden bg-[#181826] px-2 pt-3 text-right text-white/25"
          style={{ minWidth: '2.5em' }}
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        <div className="relative flex-1">
          {/* طبقة التلوين (خلفية) */}
          <pre
            ref={preRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 m-0 overflow-auto whitespace-pre-wrap break-words px-3 pt-3 text-white"
            style={{ fontFamily: 'inherit', fontSize: 'inherit', lineHeight: 'inherit' }}
            dangerouslySetInnerHTML={{ __html: highlight(value, language) + '\n' }}
          />
          {/* منطقة الكتابة الفعلية (شفافة، فوق طبقة التلوين) */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={syncScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            className="absolute inset-0 resize-none overflow-auto whitespace-pre-wrap break-words bg-transparent px-3 pt-3 text-transparent caret-white outline-none"
            style={{ fontFamily: 'inherit', fontSize: 'inherit', lineHeight: 'inherit' }}
          />
        </div>
      </div>
    </div>
  );
}
