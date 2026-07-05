'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import CodeEditor from '@/components/CodeEditor';

type Tab = 'html' | 'css' | 'javascript';

const defaults: Record<Tab, string> = {
  html: '<h1>مرحبًا! 👋</h1>\n<p>هذا هو ملعب الكود الخاص بي.</p>\n<button id="myBtn">اضغطني</button>',
  css: 'h1 {\n  color: hotpink;\n  font-family: sans-serif;\n}\n\nbutton {\n  padding: 10px 16px;\n  border-radius: 12px;\n  border: none;\n  background: #5FC58A;\n  color: white;\n  font-weight: bold;\n}',
  javascript:
    'const btn = document.getElementById("myBtn");\nlet clicks = 0;\n\nbtn.addEventListener("click", () => {\n  clicks++;\n  btn.textContent = `ضغطت ${clicks} مرة! 🎉`;\n});',
};

const tabMeta: Record<Tab, { label: string; icon: string; color: string }> = {
  html: { label: 'HTML', icon: '🧱', color: 'bg-brick' },
  css: { label: 'CSS', icon: '🎨', color: 'bg-leaf' },
  javascript: { label: 'JavaScript', icon: '⚡', color: 'bg-grape' },
};

export default function PlaygroundPage() {
  const [code, setCode] = useState<Record<Tab, string>>(defaults);
  const [activeTab, setActiveTab] = useState<Tab>('html');
  const [runKey, setRunKey] = useState(0);

  const previewDoc = useMemo(() => {
    return `<!DOCTYPE html>
<html dir="ltr" lang="ar">
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: 'Segoe UI', Tahoma, sans-serif; padding: 16px; color: #1F2A44; }
      ${code.css}
    </style>
  </head>
  <body>
    ${code.html}
    <script>${code.javascript}</script>
  </body>
</html>`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runKey]);

  function runCode() {
    setRunKey((k) => k + 1);
  }

  function resetCode() {
    setCode(defaults);
    setRunKey((k) => k + 1);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-2 text-center font-display text-3xl text-ink">الملعب 🛝</h1>
      <p className="mb-6 text-center text-ink/70">جرّب أي كود تريده وشاهد النتيجة فورًا!</p>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* المحرر */}
        <div>
          <div className="mb-2 flex gap-1">
            {(Object.keys(tabMeta) as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 font-display text-sm transition-colors ${
                  activeTab === tab ? `${tabMeta[tab].color} text-white shadow-brick` : 'bg-white text-ink/70 border-2 border-blueprint-line'
                }`}
              >
                {tabMeta[tab].icon} {tabMeta[tab].label}
              </button>
            ))}
          </div>
          <CodeEditor
            value={code[activeTab]}
            onChange={(v) => setCode((prev) => ({ ...prev, [activeTab]: v }))}
            language={activeTab}
            height="420px"
          />
          <div className="mt-3 flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={runCode}
              className="rounded-full bg-leaf px-5 py-2 font-display text-sm text-white shadow-brick brick-press"
            >
              ▶️ تشغيل
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={resetCode}
              className="rounded-full border-2 border-blueprint-line px-5 py-2 font-display text-sm text-ink/70"
            >
              ↺ إعادة تعيين
            </motion.button>
          </div>
        </div>

        {/* المعاينة */}
        <div>
          <p className="mb-2 font-display text-sm text-ink/70">👀 المعاينة المباشرة</p>
          <iframe
            title="معاينة الملعب"
            srcDoc={previewDoc}
            sandbox="allow-scripts"
            className="h-[420px] w-full rounded-block border-2 border-blueprint-deep bg-white"
          />
        </div>
      </div>
    </div>
  );
}
