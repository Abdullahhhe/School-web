import { AuthResponse, Course, RoadmapStep, User } from '@/lib/types';
import { localCourses } from '@/data/courses';
import { localRoadmap } from '@/data/roadmap';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('webkids_token');
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function safeFetch<T>(url: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.message || `طلب فاشل (${res.status})`);
    }
    return (await res.json()) as T;
  } catch {
    return null; // الخادم غير متاح؛ سيتم استخدام البيانات المحلية
  }
}

// ---------- المصادقة ----------
export async function registerUser(payload: {
  name: string;
  email: string;
  password: string;
  parentEmail?: string;
  avatar?: string;
}): Promise<{ data: AuthResponse | null; error?: string }> {
  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await res.json();
    if (!res.ok) return { data: null, error: body.message || 'تعذّر إنشاء الحساب' };
    return { data: body };
  } catch {
    return { data: null, error: 'لا يمكن الوصول إلى الخادم. شغّل الباك إند أولًا 🙂' };
  }
}

export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<{ data: AuthResponse | null; error?: string }> {
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await res.json();
    if (!res.ok) return { data: null, error: body.message || 'تعذّر تسجيل الدخول' };
    return { data: body };
  } catch {
    return { data: null, error: 'لا يمكن الوصول إلى الخادم. شغّل الباك إند أولًا 🙂' };
  }
}

// ---------- الدروس ----------
export async function fetchCourses(track?: string): Promise<Course[]> {
  const qs = track ? `?track=${encodeURIComponent(track)}` : '';
  const data = await safeFetch<Course[]>(`${API_URL}/courses${qs}`);
  if (data) return data;
  return track ? localCourses.filter((c) => c.track === track) : localCourses;
}

export async function fetchCourseById(id: string): Promise<Course | null> {
  const data = await safeFetch<Course>(`${API_URL}/course/${id}`);
  if (data) return data;
  return localCourses.find((c) => c._id === id) || null;
}

// ---------- التقدّم ----------
export async function updateProgress(payload: {
  userId: string;
  courseId: string;
  exerciseId?: string;
}): Promise<{ data: any; error?: string }> {
  try {
    const res = await fetch(`${API_URL}/progress/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(payload),
    });
    const body = await res.json();
    if (!res.ok) return { data: null, error: body.message };
    return { data: body };
  } catch {
    return { data: null, error: 'تعذّر الاتصال بالخادم لحفظ التقدّم (وضع تجريبي بلا حفظ)' };
  }
}

export async function fetchProgress(userId: string): Promise<User | null> {
  return safeFetch<User>(`${API_URL}/progress/${userId}`, { headers: authHeaders() });
}

// ---------- خريطة الطريق ----------
export async function fetchRoadmap(): Promise<RoadmapStep[]> {
  const data = await safeFetch<RoadmapStep[]>(`${API_URL}/roadmap`);
  return data || localRoadmap;
}

// ---------- لوحة تحكم المدير (Admin) ----------
async function adminFetch<T>(path: string, options?: RequestInit): Promise<{ data: T | null; error?: string }> {
  try {
    const res = await fetch(`${API_URL}/admin${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(),
        ...(options?.headers || {}),
      },
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) return { data: null, error: body.message || `طلب فاشل (${res.status})` };
    return { data: body as T };
  } catch {
    return { data: null, error: 'لا يمكن الوصول إلى الخادم. تأكّد من تشغيل الباك إند 🙂' };
  }
}

export interface AdminStats {
  courseCount: number;
  roadmapCount: number;
  userCount: number;
  adminCount: number;
}

export const fetchAdminStats = () => adminFetch<AdminStats>('/stats');

// الدروس
export const fetchAdminCourses = () => adminFetch<Course[]>('/courses');
export const createAdminCourse = (payload: Partial<Course>) =>
  adminFetch<Course>('/courses', { method: 'POST', body: JSON.stringify(payload) });
export const updateAdminCourse = (id: string, payload: Partial<Course>) =>
  adminFetch<Course>(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteAdminCourse = (id: string) => adminFetch<{ message: string }>(`/courses/${id}`, { method: 'DELETE' });

// خريطة الطريق
export const fetchAdminRoadmap = () => adminFetch<RoadmapStep[]>('/roadmap');
export const createAdminRoadmapStep = (payload: Partial<RoadmapStep>) =>
  adminFetch<RoadmapStep>('/roadmap', { method: 'POST', body: JSON.stringify(payload) });
export const updateAdminRoadmapStep = (id: string, payload: Partial<RoadmapStep>) =>
  adminFetch<RoadmapStep>(`/roadmap/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteAdminRoadmapStep = (id: string) =>
  adminFetch<{ message: string }>(`/roadmap/${id}`, { method: 'DELETE' });

// المستخدمون
export const fetchAdminUsers = () => adminFetch<User[]>('/users');
export const updateAdminUser = (id: string, payload: Partial<User>) =>
  adminFetch<User>(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteAdminUser = (id: string) => adminFetch<{ message: string }>(`/users/${id}`, { method: 'DELETE' });

// ---------- جلسة المستخدم (تخزين محلي في المتصفح) ----------
export function saveSession(auth: AuthResponse) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('webkids_token', auth.token);
  localStorage.setItem('webkids_user', JSON.stringify(auth.user));
}

export function getSessionUser(): User | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('webkids_user');
  return raw ? (JSON.parse(raw) as User) : null;
}

export function clearSession() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('webkids_token');
  localStorage.removeItem('webkids_user');
}
