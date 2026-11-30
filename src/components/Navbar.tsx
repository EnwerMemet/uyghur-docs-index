'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/', label: 'Index' },
  { href: '/start-here', label: 'Start Here' },
  { href: '/history', label: 'Who Are the Uyghurs?' },
  { href: '/multimedia', label: 'Multimedia' },
  { href: '/databases', label: 'Databases' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="group flex items-baseline gap-2.5">
          <span className="font-serif text-lg font-bold tracking-tight text-slate-900 group-hover:text-sky-800">
            Uyghur Docs Index
          </span>
          <span className="hidden text-xs font-medium text-slate-500 sm:inline">
            Curated Research &amp; Evidence
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-800 text-white'
                    : 'text-slate-700 hover:bg-stone-100 hover:text-slate-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}