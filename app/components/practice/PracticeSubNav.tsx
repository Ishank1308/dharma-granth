'use client';

import Link from '@/app/components/SiteLink';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Bookmark,
  FolderOpen,
  HardDriveDownload,
  ScrollText,
  Sun,
} from 'lucide-react';

const PRACTICE_ITEMS = [
  { href: '/practice/', en: 'Today', hi: 'साधना', Icon: Sun },
  { href: '/practice/gita-sankalpa/', en: 'Gita Sankalpa', hi: 'गीता संकल्प', Icon: ScrollText },
  { href: '/practice/bookmarks/', en: 'Saved', hi: 'सुरक्षित', Icon: Bookmark },
  { href: '/practice/desk/', en: 'Study Desk', hi: 'अध्ययन-पटल', Icon: FolderOpen },
  { href: '/practice/dashboard/', en: 'Progress', hi: 'प्रगति', Icon: BarChart3 },
  { href: '/practice/saved/', en: 'Offline', hi: 'ऑफ़लाइन', Icon: HardDriveDownload },
] as const;

/**
 * Shared sub-navigation strip across all 6 Practice / साधना views so readers can move
 * between daily tools, Gita Sankalpa, saved verses, desk, progress, and offline library.
 */
export function PracticeSubNav({ className = '' }: { className?: string }) {
  const rawPathname = usePathname() || '/practice/';
  const pathname = rawPathname.endsWith('/') ? rawPathname : `${rawPathname}/`;

  return (
    <nav aria-label="Practice sections · साधना अनुभाग" className={`min-w-0 ${className}`.trim()}>
      <div className="material-regular flex min-w-0 snap-x snap-proximity items-center gap-1.5 overflow-x-auto rounded-card border border-separator-strong/65 p-1.5 scrollbar-none md:inline-flex md:w-fit md:flex-wrap md:overflow-visible md:rounded-pill">
        {PRACTICE_ITEMS.map(({ href, en, hi, Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`chrome-press focus-ring inline-flex min-h-[44px] shrink-0 snap-start items-center gap-2 rounded-pill px-3.5 py-2 text-footnote font-semibold whitespace-nowrap motion-reduce:transform-none motion-reduce:transition-none ${
                active
                  ? 'bg-dharma-saffron text-on-tint'
                  : 'border border-separator/75 bg-surface-raised/80 text-label-secondary hover:border-tint/45 hover:bg-surface-raised hover:text-label-primary'
              }`}
            >
              {/* Wide screens drop the icons so all six sections fit cleanly on one row. */}
              <Icon className="h-4 w-4 shrink-0 md:hidden" aria-hidden="true" />
              <span>
                <span data-bi="en">{en}</span>
                <span data-bi="sep" aria-hidden="true"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">{hi}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
