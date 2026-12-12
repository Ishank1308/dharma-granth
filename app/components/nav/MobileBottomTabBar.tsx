'use client';

import Link from '@/app/components/SiteLink';
import { Bookmark, BookOpen, CalendarDays, Home, Search, Sparkles } from 'lucide-react';
import { triggerTactileFeedback } from '@/lib/haptics-lazy';

/**
 * The phone tab bar: a floating glass bar a thumb's reach from the bottom (globals.css `.phone-bar`,
 * the shape every phone bottom bar shares), with six destinations: Home, Search, Library, Sadhana,
 * Panchang and Saved. The current one sits on a soft saffron pill (motion.css), so the bar carries
 * no other decoration.
 */
const TAB = 'group relative flex min-h-[44px] min-w-0 flex-col items-center justify-center gap-0.5 transition active:scale-95';
const TAB_ON = 'font-semibold text-dharma-saffron';
const TAB_OFF = 'text-dharma-muted hover:text-dharma-text';
const LABEL = 'min-w-0 max-w-full truncate px-0.5 text-center text-[clamp(11px,3vw,13px)] tracking-tight';

export function MobileBottomTabBar({
  isActive,
  bookmarkCount,
  onOpenSearch,
}: {
  isActive: (href: string) => boolean;
  bookmarkCount: number;
  onOpenSearch: () => void;
}) {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="apple-bar mobile-tab-bar phone-bar fixed z-30 border lg:hidden"
    >
      <div className="grid h-14 grid-cols-6 px-1">
        {/* 1. Home */}
        <Link
          href="/"
          onClick={() => setTimeout(() => triggerTactileFeedback('light', 'softTap'), 0)}
          aria-current={isActive('/') ? 'page' : undefined}
          className={`${TAB} ${isActive('/') ? TAB_ON : TAB_OFF}`}
        >
          <Home className="h-5 w-5" aria-hidden="true" />
          <span data-mobile-nav-label className={LABEL}>Home</span>
        </Link>

        {/* 2. Search Button */}
        <button
          type="button"
          onClick={onOpenSearch}
          className={`${TAB} ${TAB_OFF}`}
          aria-label="खोजें (Search)"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
          <span data-mobile-nav-label className={LABEL}>Search</span>
        </button>

        {/* 3. Library */}
        <Link
          href="/scriptures/"
          onClick={() => setTimeout(() => triggerTactileFeedback('light', 'softTap'), 0)}
          aria-current={isActive('/scriptures/') ? 'page' : undefined}
          className={`${TAB} ${isActive('/scriptures/') ? TAB_ON : TAB_OFF}`}
        >
          <BookOpen className="h-5 w-5" aria-hidden="true" />
          <span data-mobile-nav-label className={LABEL}>Library</span>
        </Link>

        {/* 4. Sadhana */}
        <Link
          href="/practice/"
          onClick={() => setTimeout(() => triggerTactileFeedback('light', 'softTap'), 0)}
          aria-current={isActive('/practice/') && !isActive('/practice/bookmarks/') ? 'page' : undefined}
          className={`${TAB} ${isActive('/practice/') && !isActive('/practice/bookmarks/') ? TAB_ON : TAB_OFF}`}
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <span data-mobile-nav-label className={LABEL}>Sadhana</span>
        </Link>

        {/* 5. Panchang */}
        <Link
          href="/panchang/"
          onClick={() => setTimeout(() => triggerTactileFeedback('light', 'softTap'), 0)}
          aria-current={isActive('/panchang/') ? 'page' : undefined}
          className={`${TAB} ${isActive('/panchang/') ? TAB_ON : TAB_OFF}`}
        >
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
          <span data-mobile-nav-label className={LABEL}>Panchang</span>
        </Link>

        {/* 6. Saved Verses */}
        <Link
          href="/practice/bookmarks/"
          onClick={() => setTimeout(() => triggerTactileFeedback('light', 'softTap'), 0)}
          aria-current={isActive('/practice/bookmarks/') ? 'page' : undefined}
          className={`${TAB} ${isActive('/practice/bookmarks/') ? TAB_ON : TAB_OFF}`}
        >
          <div className="relative">
            <Bookmark className="h-5 w-5" aria-hidden="true" />
            {bookmarkCount > 0 && (
              <span className="absolute -top-1 -right-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-dharma-saffron px-1 text-[9px] font-semibold text-white dark:text-black">
                {bookmarkCount > 9 ? '9+' : bookmarkCount}
              </span>
            )}
          </div>
          <span data-mobile-nav-label className={LABEL}>Saved</span>
        </Link>
      </div>
    </nav>
  );
}
