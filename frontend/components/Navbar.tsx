'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getSessionUser } from '@/lib/api';
import type { User } from '@/lib/types';

const links = [
  { href: '/', label: 'الرئيسية' },
  { href: '/courses', label: 'الدروس' },
  { href: '/playground', label: 'الملعب' },
  { href: '/roadmap', label: 'خريطة الطريق' },
  { href: '/about', label: 'عن المنصة' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(getSessionUser());
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-blueprint-line bg-blueprint-paper/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-xl text-ink">
          <motion.span
            className="text-2xl"
            aria-hidden
            animate={{ rotate: [0, -8, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            🧰
          </motion.span>
          <span className="gradient-text">ورشة الكود الصغيرة</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 font-display text-sm transition-colors ${
                    active ? 'text-white' : 'text-ink hover:bg-blueprint-line/60'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-brick shadow-brick"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </Link>
              </li>
            );
          })}
          {user?.role === 'admin' && (
            <li>
              <Link
                href="/admin"
                className={`flex items-center gap-1 rounded-full px-4 py-2 font-display text-sm transition-colors ${
                  pathname === '/admin' ? 'bg-grape text-white shadow-brick' : 'text-grape-dark hover:bg-grape/10'
                }`}
              >
                🛠️ لوحة التحكم
              </Link>
            </li>
          )}
        </ul>

        <div className="flex items-center gap-2">
          {user ? (
            <Link
              href="/profile"
              className="flex items-center gap-2 rounded-full border-2 border-blueprint-line bg-white px-3 py-1.5 font-display text-sm text-ink shadow-sm transition hover:shadow-card"
            >
              <span className="text-lg">{user.avatar}</span>
              {user.name}
            </Link>
          ) : (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/profile"
                className="block rounded-full bg-leaf px-4 py-2 font-display text-sm text-white shadow-brick brick-press"
              >
                دخول الطفل
              </Link>
            </motion.div>
          )}
          <Link
            href="/parent"
            className="hidden rounded-full border-2 border-grape px-4 py-2 font-display text-sm text-grape-dark transition hover:bg-grape/10 sm:block"
          >
            وضع الوالدين 👨‍👩‍👧
          </Link>
        </div>
      </nav>

      {/* قائمة موبايل بسيطة أسفل الهيدر */}
      <ul className="flex justify-between gap-1 overflow-x-auto px-3 pb-2 md:hidden">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                className={`block rounded-full px-3 py-1.5 font-display text-xs whitespace-nowrap transition-colors ${
                  active ? 'bg-brick text-white' : 'bg-white text-ink border border-blueprint-line'
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
        {user?.role === 'admin' && (
          <li className="shrink-0">
            <Link
              href="/admin"
              className={`block rounded-full px-3 py-1.5 font-display text-xs whitespace-nowrap transition-colors ${
                pathname === '/admin' ? 'bg-grape text-white' : 'bg-white text-grape-dark border border-grape'
              }`}
            >
              🛠️ الإدارة
            </Link>
          </li>
        )}
      </ul>
    </header>
  );
}
