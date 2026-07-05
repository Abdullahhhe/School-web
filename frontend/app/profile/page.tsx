'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  clearSession,
  fetchProgress,
  getSessionUser,
  loginUser,
  registerUser,
  saveSession,
} from '@/lib/api';
import type { User } from '@/lib/types';
import ProgressBar from '@/components/ProgressBar';
import Badge from '@/components/Badge';

const avatars = ['🦊', '🐱', '🐼', '🦄', '🐸', '🐵', '🤖', '🦖'];

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [form, setForm] = useState({ name: '', email: '', password: '', parentEmail: '', avatar: '🦊' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const sessionUser = getSessionUser();
    setUser(sessionUser);
    if (sessionUser) {
      fetchProgress(sessionUser._id).then((fresh) => {
        if (fresh) setUser(fresh);
      });
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result =
      mode === 'register' ? await registerUser(form) : await loginUser({ email: form.email, password: form.password });

    setLoading(false);
    if (result.error || !result.data) {
      setError(result.error || 'حدث خطأ ما');
      return;
    }
    saveSession(result.data);
    setUser(result.data.user);
  }

  function handleLogout() {
    clearSession();
    setUser(null);
    router.refresh();
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <h1 className="mb-6 text-center font-display text-2xl text-ink">
          {mode === 'register' ? 'إنشاء حساب طفل جديد 🧒' : 'تسجيل الدخول 👋'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-block border-2 border-blueprint-line bg-white p-6">
          {mode === 'register' && (
            <>
              <div>
                <label className="mb-1 block font-display text-sm text-ink/70">اسمك</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                  placeholder="مثال: سارة"
                />
              </div>
              <div>
                <label className="mb-1 block font-display text-sm text-ink/70">اختر صورتك</label>
                <div className="flex flex-wrap gap-2">
                  {avatars.map((a) => (
                    <button
                      type="button"
                      key={a}
                      onClick={() => setForm({ ...form, avatar: a })}
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border-2 text-2xl ${
                        form.avatar === a ? 'border-brick bg-brick/10' : 'border-blueprint-line'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-1 block font-display text-sm text-ink/70">بريد ولي الأمر (اختياري)</label>
                <input
                  type="email"
                  value={form.parentEmail}
                  onChange={(e) => setForm({ ...form, parentEmail: e.target.value })}
                  className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                  placeholder="parent@example.com"
                />
              </div>
            </>
          )}

          <div>
            <label className="mb-1 block font-display text-sm text-ink/70">البريد الإلكتروني</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
            />
          </div>
          <div>
            <label className="mb-1 block font-display text-sm text-ink/70">كلمة المرور</label>
            <input
              required
              type="password"
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
            />
          </div>

          {error && <p className="rounded-xl bg-brick/15 p-2 text-center text-sm text-brick-dark">{error}</p>}

          <button
            disabled={loading}
            className="w-full rounded-full bg-brick px-5 py-2.5 font-display text-white shadow-brick brick-press disabled:opacity-60"
          >
            {loading ? 'جاري...' : mode === 'register' ? 'إنشاء الحساب 🚀' : 'دخول'}
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === 'register' ? 'login' : 'register')}
            className="w-full text-center font-display text-sm text-grape-dark"
          >
            {mode === 'register' ? 'لديك حساب؟ سجّل الدخول' : 'ليس لديك حساب؟ أنشئ واحدًا'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between rounded-block border-2 border-blueprint-line bg-white p-6">
        <div className="flex items-center gap-4">
          <span className="text-5xl">{user.avatar}</span>
          <div>
            <h1 className="font-display text-2xl text-ink">{user.name}</h1>
            <p className="text-sm text-ink/60">⭐ {user.points} نقطة</p>
          </div>
        </div>
        <button onClick={handleLogout} className="font-display text-sm text-ink/50 underline">
          تسجيل الخروج
        </button>
      </div>

      <div className="mb-8 space-y-4 rounded-block border-2 border-blueprint-line bg-white p-6">
        <h2 className="font-display text-lg text-ink">تقدّمي 📊</h2>
        <ProgressBar percent={user.progress.html} color="bg-brick" label="HTML 🧱" />
        <ProgressBar percent={user.progress.css} color="bg-leaf" label="CSS 🎨" />
        <ProgressBar percent={user.progress.js} color="bg-grape" label="JavaScript ⚡" />
        <ProgressBar percent={user.progress.project} color="bg-sun" label="المشروع النهائي 🏆" />
      </div>

      <div className="rounded-block border-2 border-blueprint-line bg-white p-6">
        <h2 className="mb-4 font-display text-lg text-ink">شاراتي 🏅</h2>
        {user.badges.length === 0 ? (
          <p className="text-sm text-ink/50">لم تحصل على شارات بعد. أكمل درسك الأول لتحصل على أول شارة!</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {user.badges.map((badge) => (
              <Badge key={badge.id} badge={badge} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
