'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedCounter from '@/components/AnimatedCounter';
import { getSessionUser } from '@/lib/api';
import {
  fetchAdminStats,
  fetchAdminCourses,
  createAdminCourse,
  updateAdminCourse,
  deleteAdminCourse,
  fetchAdminRoadmap,
  createAdminRoadmapStep,
  updateAdminRoadmapStep,
  deleteAdminRoadmapStep,
  fetchAdminUsers,
  updateAdminUser,
  deleteAdminUser,
  type AdminStats,
} from '@/lib/api';
import type { Course, RoadmapStep, Track, User } from '@/lib/types';

type Tab = 'courses' | 'roadmap' | 'users';

const tracks: Track[] = ['intro', 'html', 'css', 'javascript', 'project'];

const emptyCourse: Partial<Course> = {
  title: '',
  level: 0,
  track: 'html',
  order: 1,
  description: '',
  videoUrl: '',
  content: '',
  estimatedMinutes: 10,
  exercises: [],
};

const emptyStep: Partial<RoadmapStep> = {
  title: '',
  description: '',
  track: 'html',
  order: 1,
  icon: '🧩',
  nextStep: '',
};

export default function AdminPage() {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [tab, setTab] = useState<Tab>('courses');
  const [stats, setStats] = useState<AdminStats | null>(null);

  const [courses, setCourses] = useState<Course[]>([]);
  const [roadmap, setRoadmap] = useState<RoadmapStep[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  // نموذج إضافة/تعديل
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'course' | 'step' | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [courseForm, setCourseForm] = useState<Partial<Course>>(emptyCourse);
  const [stepForm, setStepForm] = useState<Partial<RoadmapStep>>(emptyStep);

  useEffect(() => {
    const user = getSessionUser();
    if (!user || user.role !== 'admin') {
      router.replace('/profile');
      return;
    }
    setAuthorized(true);
    setChecked(true);
  }, [router]);

  useEffect(() => {
    if (authorized) loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authorized]);

  function flashToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  }

  async function loadAll() {
    setLoading(true);
    setError('');
    const [s, c, r, u] = await Promise.all([
      fetchAdminStats(),
      fetchAdminCourses(),
      fetchAdminRoadmap(),
      fetchAdminUsers(),
    ]);
    if (s.data) setStats(s.data);
    if (c.data) setCourses(c.data);
    if (r.data) setRoadmap(r.data);
    if (u.data) setUsers(u.data);
    if (!s.data && !c.data) setError(s.error || c.error || 'تعذّر تحميل بيانات لوحة التحكم');
    setLoading(false);
  }

  function openAddCourse() {
    setModalType('course');
    setEditingId(null);
    setCourseForm(emptyCourse);
    setModalOpen(true);
  }
  function openEditCourse(c: Course) {
    setModalType('course');
    setEditingId(c._id);
    setCourseForm(c);
    setModalOpen(true);
  }
  function openAddStep() {
    setModalType('step');
    setEditingId(null);
    setStepForm(emptyStep);
    setModalOpen(true);
  }
  function openEditStep(s: RoadmapStep) {
    setModalType('step');
    setEditingId(s._id);
    setStepForm(s);
    setModalOpen(true);
  }

  async function submitCourse(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const result = editingId
      ? await updateAdminCourse(editingId, courseForm)
      : await createAdminCourse({ ...courseForm, exercises: courseForm.exercises || [] });
    setLoading(false);
    if (result.error || !result.data) {
      setError(result.error || 'تعذّر حفظ الدرس');
      return;
    }
    setModalOpen(false);
    flashToast(editingId ? 'تم تحديث الدرس ✏️' : 'تمت إضافة الدرس ✅');
    loadAll();
  }

  async function submitStep(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const result = editingId
      ? await updateAdminRoadmapStep(editingId, stepForm)
      : await createAdminRoadmapStep(stepForm);
    setLoading(false);
    if (result.error || !result.data) {
      setError(result.error || 'تعذّر حفظ الخطوة');
      return;
    }
    setModalOpen(false);
    flashToast(editingId ? 'تم تحديث الخطوة ✏️' : 'تمت إضافة الخطوة ✅');
    loadAll();
  }

  async function removeCourse(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا الدرس؟')) return;
    const result = await deleteAdminCourse(id);
    if (result.error) return setError(result.error);
    flashToast('تم حذف الدرس 🗑️');
    loadAll();
  }
  async function removeStep(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذه الخطوة؟')) return;
    const result = await deleteAdminRoadmapStep(id);
    if (result.error) return setError(result.error);
    flashToast('تم حذف الخطوة 🗑️');
    loadAll();
  }
  async function removeUser(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا المستخدم؟')) return;
    const result = await deleteAdminUser(id);
    if (result.error) return setError(result.error);
    flashToast('تم حذف المستخدم 🗑️');
    loadAll();
  }
  async function changeUserRole(id: string, role: User['role']) {
    const result = await updateAdminUser(id, { role });
    if (result.error) return setError(result.error);
    flashToast('تم تحديث الصلاحية ✅');
    loadAll();
  }

  if (!checked) {
    return <div className="flex min-h-[50vh] items-center justify-center font-display text-ink/60">جاري التحقق من الصلاحية...</div>;
  }
  if (!authorized) return null;

  return (
    <div className="relative mx-auto max-w-6xl px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <h1 className="font-display text-3xl text-ink">
            لوحة تحكم <span className="gradient-text">المدير</span> 🛠️
          </h1>
          <p className="text-sm text-ink/60">إدارة كاملة للدروس وخريطة الطريق والمستخدمين</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={loadAll}
          className="rounded-full border-2 border-blueprint-line bg-white px-4 py-2 font-display text-sm text-ink shadow-sm"
          title="تحديث"
        >
          🔄
        </motion.button>
      </motion.div>

      {/* بطاقات إحصائيات */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: 'الدروس', value: stats?.courseCount ?? courses.length, icon: '📚', color: 'bg-brick' },
          { label: 'خريطة الطريق', value: stats?.roadmapCount ?? roadmap.length, icon: '🗺️', color: 'bg-sky' },
          { label: 'المستخدمون', value: stats?.userCount ?? users.length, icon: '👥', color: 'bg-leaf' },
          { label: 'المدراء', value: stats?.adminCount ?? 0, icon: '🛡️', color: 'bg-grape' },
          {
            label: 'متوسط التقدّم',
            value: users.length
              ? Math.round(
                  users.reduce((sum, u: any) => sum + (u.overallProgress ?? 0), 0) / users.length
                )
              : 0,
            icon: '📈',
            color: 'bg-cta-gradient',
            suffix: '%',
          },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ delay: i * 0.07 }}
            className="lift-card rounded-block border-2 border-blueprint-line bg-white p-4 shadow-card"
          >
            <div className={`mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl ${s.color} text-lg text-white`}>
              {s.icon}
            </div>
            <div className="font-display text-2xl text-ink">
              <AnimatedCounter value={s.value} />
              {s.suffix || ''}
            </div>
            <div className="text-xs text-ink/60">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* تبويبات */}
      <div className="mb-6 flex gap-2 rounded-full border-2 border-blueprint-line bg-white p-1.5 w-fit">
        {([
          ['courses', '📚 الدروس'],
          ['roadmap', '🗺️ خريطة الطريق'],
          ['users', '👥 المستخدمون'],
        ] as [Tab, string][]).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`relative rounded-full px-4 py-2 font-display text-sm transition-colors ${
              tab === key ? 'text-white' : 'text-ink/70 hover:bg-blueprint-line/50'
            }`}
          >
            {tab === key && (
              <motion.span
                layoutId="admin-tab-pill"
                className="absolute inset-0 -z-10 rounded-full bg-grape"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            {label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-4 rounded-xl bg-brick/15 p-3 text-center text-sm text-brick-dark">{error}</div>
      )}

      <AnimatePresence mode="wait">
        {tab === 'courses' && (
          <motion.div key="courses" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="mb-4 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={openAddCourse}
                className="rounded-full bg-brick px-5 py-2.5 font-display text-sm text-white shadow-brick brick-press"
              >
                ➕ إضافة درس
              </motion.button>
            </div>
            <div className="overflow-x-auto rounded-block border-2 border-blueprint-line bg-white shadow-card">
              <table className="w-full text-right text-sm">
                <thead className="bg-blueprint-paper font-display text-ink/70">
                  <tr>
                    <th className="px-4 py-3">العنوان</th>
                    <th className="px-4 py-3">المسار</th>
                    <th className="px-4 py-3">المستوى</th>
                    <th className="px-4 py-3">الترتيب</th>
                    <th className="px-4 py-3">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c) => (
                    <motion.tr
                      key={c._id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border-t border-blueprint-line/60 hover:bg-blueprint-paper/60"
                    >
                      <td className="px-4 py-3 font-display text-ink">{c.title}</td>
                      <td className="px-4 py-3 text-ink/70">{c.track}</td>
                      <td className="px-4 py-3 text-ink/70">{c.level}</td>
                      <td className="px-4 py-3 text-ink/70">{c.order}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEditCourse(c)}
                            className="rounded-full border border-sky px-3 py-1 text-xs text-sky-dark hover:bg-sky/10"
                          >
                            تعديل
                          </button>
                          <button
                            onClick={() => removeCourse(c._id)}
                            className="rounded-full border border-brick px-3 py-1 text-xs text-brick-dark hover:bg-brick/10"
                          >
                            حذف
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                  {courses.length === 0 && !loading && (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-ink/50">
                        لا توجد دروس بعد
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {tab === 'roadmap' && (
          <motion.div key="roadmap" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="mb-4 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={openAddStep}
                className="rounded-full bg-sky px-5 py-2.5 font-display text-sm text-white shadow-brick brick-press"
              >
                ➕ إضافة خطوة
              </motion.button>
            </div>
            <div className="overflow-x-auto rounded-block border-2 border-blueprint-line bg-white shadow-card">
              <table className="w-full text-right text-sm">
                <thead className="bg-blueprint-paper font-display text-ink/70">
                  <tr>
                    <th className="px-4 py-3">الأيقونة</th>
                    <th className="px-4 py-3">العنوان</th>
                    <th className="px-4 py-3">المسار</th>
                    <th className="px-4 py-3">الترتيب</th>
                    <th className="px-4 py-3">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {roadmap.map((s) => (
                    <motion.tr
                      key={s._id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border-t border-blueprint-line/60 hover:bg-blueprint-paper/60"
                    >
                      <td className="px-4 py-3 text-lg">{s.icon}</td>
                      <td className="px-4 py-3 font-display text-ink">{s.title}</td>
                      <td className="px-4 py-3 text-ink/70">{s.track}</td>
                      <td className="px-4 py-3 text-ink/70">{s.order}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEditStep(s)}
                            className="rounded-full border border-sky px-3 py-1 text-xs text-sky-dark hover:bg-sky/10"
                          >
                            تعديل
                          </button>
                          <button
                            onClick={() => removeStep(s._id)}
                            className="rounded-full border border-brick px-3 py-1 text-xs text-brick-dark hover:bg-brick/10"
                          >
                            حذف
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                  {roadmap.length === 0 && !loading && (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-ink/50">
                        لا توجد خطوات بعد
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {tab === 'users' && (
          <motion.div key="users" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="overflow-x-auto rounded-block border-2 border-blueprint-line bg-white shadow-card">
              <table className="w-full text-right text-sm">
                <thead className="bg-blueprint-paper font-display text-ink/70">
                  <tr>
                    <th className="px-4 py-3">المستخدم</th>
                    <th className="px-4 py-3">البريد</th>
                    <th className="px-4 py-3">النقاط</th>
                    <th className="px-4 py-3">الصلاحية</th>
                    <th className="px-4 py-3">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <motion.tr
                      key={u._id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border-t border-blueprint-line/60 hover:bg-blueprint-paper/60"
                    >
                      <td className="px-4 py-3 font-display text-ink">
                        {u.avatar} {u.name}
                      </td>
                      <td className="px-4 py-3 text-ink/70">{u.email}</td>
                      <td className="px-4 py-3 text-ink/70">{u.points}</td>
                      <td className="px-4 py-3">
                        <select
                          value={u.role}
                          onChange={(e) => changeUserRole(u._id, e.target.value as User['role'])}
                          className="rounded-lg border border-blueprint-line bg-white px-2 py-1 text-xs"
                        >
                          <option value="child">طفل</option>
                          <option value="parent">ولي أمر</option>
                          <option value="admin">مدير</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => removeUser(u._id)}
                          className="rounded-full border border-brick px-3 py-1 text-xs text-brick-dark hover:bg-brick/10"
                        >
                          حذف
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                  {users.length === 0 && !loading && (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-ink/50">
                        لا يوجد مستخدمون بعد
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* تنبيه نجاح */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 font-display text-sm text-white shadow-glow"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* نافذة الإضافة/التعديل */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-block border-2 border-blueprint-line bg-white p-6 shadow-glow"
            >
              {modalType === 'course' ? (
                <form onSubmit={submitCourse} className="space-y-3">
                  <h2 className="mb-2 font-display text-xl text-ink">
                    {editingId ? 'تعديل الدرس ✏️' : 'إضافة درس جديد ➕'}
                  </h2>
                  <Field label="العنوان">
                    <input
                      required
                      value={courseForm.title || ''}
                      onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                      className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="المسار">
                      <select
                        value={courseForm.track || 'html'}
                        onChange={(e) => setCourseForm({ ...courseForm, track: e.target.value as Track })}
                        className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      >
                        {tracks.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="المستوى (0-4)">
                      <input
                        type="number"
                        min={0}
                        max={4}
                        value={courseForm.level ?? 0}
                        onChange={(e) => setCourseForm({ ...courseForm, level: Number(e.target.value) as Course['level'] })}
                        className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      />
                    </Field>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="الترتيب">
                      <input
                        type="number"
                        min={0}
                        value={courseForm.order ?? 1}
                        onChange={(e) => setCourseForm({ ...courseForm, order: Number(e.target.value) })}
                        className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      />
                    </Field>
                    <Field label="الدقائق المقدّرة">
                      <input
                        type="number"
                        min={1}
                        value={courseForm.estimatedMinutes ?? 10}
                        onChange={(e) => setCourseForm({ ...courseForm, estimatedMinutes: Number(e.target.value) })}
                        className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      />
                    </Field>
                  </div>
                  <Field label="الوصف">
                    <textarea
                      required
                      value={courseForm.description || ''}
                      onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                      className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      rows={2}
                    />
                  </Field>
                  <Field label="المحتوى">
                    <textarea
                      required
                      value={courseForm.content || ''}
                      onChange={(e) => setCourseForm({ ...courseForm, content: e.target.value })}
                      className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      rows={3}
                    />
                  </Field>
                  <Field label="رابط الفيديو (اختياري)">
                    <input
                      value={courseForm.videoUrl || ''}
                      onChange={(e) => setCourseForm({ ...courseForm, videoUrl: e.target.value })}
                      className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                    />
                  </Field>
                  <ModalActions loading={loading} onCancel={() => setModalOpen(false)} editing={!!editingId} />
                </form>
              ) : (
                <form onSubmit={submitStep} className="space-y-3">
                  <h2 className="mb-2 font-display text-xl text-ink">
                    {editingId ? 'تعديل الخطوة ✏️' : 'إضافة خطوة جديدة ➕'}
                  </h2>
                  <Field label="العنوان">
                    <input
                      required
                      value={stepForm.title || ''}
                      onChange={(e) => setStepForm({ ...stepForm, title: e.target.value })}
                      className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                    />
                  </Field>
                  <Field label="الوصف">
                    <textarea
                      required
                      value={stepForm.description || ''}
                      onChange={(e) => setStepForm({ ...stepForm, description: e.target.value })}
                      className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      rows={2}
                    />
                  </Field>
                  <div className="grid grid-cols-3 gap-3">
                    <Field label="المسار">
                      <select
                        value={stepForm.track || 'html'}
                        onChange={(e) => setStepForm({ ...stepForm, track: e.target.value as Track })}
                        className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      >
                        {tracks.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="الترتيب">
                      <input
                        type="number"
                        min={0}
                        value={stepForm.order ?? 1}
                        onChange={(e) => setStepForm({ ...stepForm, order: Number(e.target.value) })}
                        className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      />
                    </Field>
                    <Field label="الأيقونة">
                      <input
                        value={stepForm.icon || '🧩'}
                        onChange={(e) => setStepForm({ ...stepForm, icon: e.target.value })}
                        className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                      />
                    </Field>
                  </div>
                  <Field label="الخطوة التالية المقترحة">
                    <input
                      value={stepForm.nextStep || ''}
                      onChange={(e) => setStepForm({ ...stepForm, nextStep: e.target.value })}
                      className="w-full rounded-xl border-2 border-blueprint-line px-3 py-2"
                    />
                  </Field>
                  <ModalActions loading={loading} onCancel={() => setModalOpen(false)} editing={!!editingId} />
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block font-display text-xs text-ink/60">{label}</label>
      {children}
    </div>
  );
}

function ModalActions({ loading, onCancel, editing }: { loading: boolean; onCancel: () => void; editing: boolean }) {
  return (
    <div className="flex gap-2 pt-2">
      <button
        type="submit"
        disabled={loading}
        className="flex-1 rounded-full bg-grape px-4 py-2.5 font-display text-sm text-white shadow-brick brick-press disabled:opacity-60"
      >
        {loading ? 'جاري الحفظ...' : editing ? 'حفظ التعديلات' : 'إضافة'}
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="rounded-full border-2 border-blueprint-line px-4 py-2.5 font-display text-sm text-ink/70"
      >
        إلغاء
      </button>
    </div>
  );
}
