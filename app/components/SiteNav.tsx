'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from '@/app/components/SiteLink';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { useFoldingTitle } from '@/lib/useFoldingTitle';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';
import { useTheme, type Theme } from './ThemeProvider';
import { useLanguagePreference } from '@/lib/useLanguagePreference';
import { triggerTactileFeedback } from '@/lib/haptics-lazy';
import { THEME_IDS } from '@/lib/site-theme';
import { OPEN_SEARCH_EVENT, type OpenSearchDetail } from '@/lib/search-events';
import {
  buildDrawerSections,
  desktopPrimaryItems,
  isNavRouteActive,
  isTypingTarget,
} from './nav/nav-data';
import { DesktopExploreMenu } from './nav/DesktopExploreMenu';
import { HeaderThemeMenu } from './nav/HeaderThemeMenu';
import { HeaderQuietModes } from './nav/HeaderQuietModes';
import { MobileBottomTabBar } from './nav/MobileBottomTabBar';

// Lazy-load the heavy search modal to avoid bundling search index in the critical path
const loadSearchModal = () =>
  import('./GlobalSearchModal').then((m) => {
    // Hover/focus warms the index JSON before first open; the modal dedupes repeats.
    m.warmSearchIndexes();
    return m;
  });
const GlobalSearchModal = dynamic(
  () => loadSearchModal().then((m) => m.GlobalSearchModal),
  { ssr: false },
);

// The phone menu renders nothing until it is opened, so its code loads on the first press,
// warmed when a finger or pointer reaches the menu button.
const loadMobileNavDrawer = () => import('./nav/MobileNavDrawer');
const MobileNavDrawer = dynamic(() => loadMobileNavDrawer().then((m) => m.MobileNavDrawer), { ssr: false });

export function SiteNav({
  libraryVerses,
  gitaChapters,
  gitaVerses,
}: {
  /** Verses counted from the published library. */
  libraryVerses: number;
  gitaChapters: number;
  gitaVerses: number;
}) {
  const formatCount = useCallback((value: number) => new Intl.NumberFormat('en-IN').format(value), []);
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Stays true after the first open, so the drawer can play its closing animation.
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMounted, setSearchMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchAnchor, setSearchAnchor] = useState<HTMLButtonElement>();
  const [shortcutLabel, setShortcutLabel] = useState('Ctrl K');
  const [bookmarkCount, setBookmarkCount] = useState<number>(0);
  // The theme icon swaps with a little turn, but only after the reader changes it, never on first paint.
  const [themeTouched, setThemeTouched] = useState(false);

  const { theme, setTheme } = useTheme();
  const { preference, setPreference } = useLanguagePreference();
  // The home page opens on its own hero, so only inner pages fold their title into the bar. Called
  // after the language hook, whose effect sets <html data-ui-lang> before the bar title reads it.
  const fold = useFoldingTitle(pathname, pathname !== '/', preference);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = useCallback(
    (href: string): boolean => isNavRouteActive(pathname, href),
    [pathname],
  );

  // Sync the saved-verses count shown on the phone tab bar
  const refreshStorageMetrics = useCallback(() => {
    try {
      const saved = localStorage.getItem('dharma.bookmarkedVerses');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setBookmarkCount(parsed.length);
      } else {
        setBookmarkCount(0);
      }
    } catch {
      setBookmarkCount(0);
    }
  }, []);

  useEffect(() => {
    refreshStorageMetrics();
    window.addEventListener('storage', refreshStorageMetrics);
    window.addEventListener('dharma-bookmark-updated', refreshStorageMetrics);
    return () => {
      window.removeEventListener('storage', refreshStorageMetrics);
      window.removeEventListener('dharma-bookmark-updated', refreshStorageMetrics);
    };
  }, [refreshStorageMetrics, pathname]);

  useEffect(() => {
    if (searchOpen) setSearchMounted(true);
    else {
      setSearchQuery('');
      setSearchAnchor(undefined);
    }
  }, [searchOpen]);

  // Global search event listener
  useEffect(() => {
    function handleOpenSearch(e: Event) {
      const { query, anchor } = (e as CustomEvent<OpenSearchDetail>).detail ?? {};
      setSearchQuery(query ?? '');
      setSearchAnchor(anchor);
      setSearchOpen(true);
    }
    window.addEventListener(OPEN_SEARCH_EVENT, handleOpenSearch);
    return () => window.removeEventListener(OPEN_SEARCH_EVENT, handleOpenSearch);
  }, []);

  // Keyboard shortcut detection
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) {
      setShortcutLabel('⌘K');
    }
  }, []);

  // Global key bindings
  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if (e.isComposing || e.keyCode === 229) return;
      // Close search even if the lazily mounted dialog has not attached its key listener yet.
      if (e.key === 'Escape') {
        setSearchOpen(false);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !isTypingTarget(e.target)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const handleToggleDrawer = () => {
    triggerTactileFeedback('medium', 'softTap');
    setDrawerMounted(true);
    setDrawerOpen((prev) => !prev);
  };

  const handleCloseDrawer = useCallback(() => {
    triggerTactileFeedback('light', 'softTap');
    setDrawerOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const handleSelectTheme = useCallback(
    (next: Theme) => {
      setTheme(next);
      setThemeTouched(true);
    },
    [setTheme],
  );

  const handleOpenSearchModal = useCallback(() => {
    triggerTactileFeedback('light', 'softTap');
    setDrawerOpen(false);
    setSearchOpen(true);
  }, []);

  const drawerSections = useMemo(
    () =>
      buildDrawerSections({
        libraryVerses,
        gitaChapters,
        gitaVerses,
        formatCount,
      }),
    [libraryVerses, gitaChapters, gitaVerses, formatCount],
  );

  return (
    <>
      {/* ── Compact Sticky Header ────────────────────────────────────────── */}
      <nav
        data-site-header="true"
        data-library-verse-count={libraryVerses}
        data-theme-options={THEME_IDS.join(',')}
        data-title-folded={fold.folded && fold.title ? 'true' : undefined}
        className="apple-bar sticky top-0 z-40 border-b transition-colors duration-fast"
        aria-label="Primary navigation"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 2xl:max-w-[1760px]">
          <div className="flex h-[52px] items-center justify-between gap-1 sm:gap-4 lg:gap-1 xl:gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="group flex min-h-[44px] min-w-[44px] shrink items-center gap-1.5 rounded-xl pr-0 max-lg:flex-1 sm:gap-2.5 sm:pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500/40"
              aria-label="Dharma Granth Home"
            >
              <span
                className="chrome-press flex h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#fdf6ea] ring-1 ring-dharma-border"
                aria-hidden="true"
              >
                <Image
                  src="/logo-mark.webp"
                  alt=""
                  width={40}
                  height={40}
                  priority
                  className="h-full w-full object-cover"
                />
              </span>
              <div className="bar-title-stack grid min-w-0 grid-cols-[minmax(0,1fr)]">
                <div className="bar-wordmark flex min-w-0 items-baseline gap-2">
                  <span className="min-w-0 truncate text-body font-semibold tracking-[-0.022em] text-dharma-text max-[359px]:text-[15px] max-[359px]:tracking-[-0.03em]">
                    Dharma Granth
                  </span>{' '}
                  <span lang="hi" className="hidden font-devanagari text-footnote text-dharma-muted sm:inline">
                    धर्म ग्रंथ
                  </span>
                </div>{' '}
                {/* The page's large title, once it has folded up under the bar (lib/useFoldingTitle). */}
                <span className="bar-page-title truncate text-body font-semibold tracking-[-0.022em] text-dharma-text" aria-hidden="true">
                  {fold.title}
                </span>
              </div>
            </Link>{' '}

            {/* Desktop primary navigation: plain words on the bar. The current page is marked by its
                weight and a short dawn bar beneath (colour.css), nothing else. */}
            <div className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
              <div className="inline-flex items-center gap-0.5 xl:gap-1">
                {desktopPrimaryItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-footnote transition-colors duration-fast 2xl:px-3 ${
                      isActive(item.href)
                        ? 'font-semibold text-dharma-text'
                        : 'text-dharma-text/65 hover:text-dharma-text'
                    }`}
                  >
                    <span className="inline-flex items-baseline gap-1">
                      <span data-bi="en">{item.label}</span>{' '}
                      <span lang="hi" data-bi="hi" data-bi-lead className="hidden text-[12.5px] font-devanagari text-dharma-muted 2xl:inline">
                        {item.labelHi}
                      </span>{' '}
                    </span>
                  </Link>
                ))}

                <DesktopExploreMenu pathname={pathname} isActive={isActive} />
              </div>
            </div>

            {/* Header Right Cluster */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              {/* Desktop Search Button */}
              <button
                type="button"
                onClick={handleOpenSearchModal}
                onPointerEnter={() => void loadSearchModal()}
                onFocus={() => void loadSearchModal()}
                className="apple-icon-button hidden lg:flex h-9 gap-2 px-2.5 text-footnote text-dharma-muted"
                aria-label="खोजें (Search)"
                aria-keyshortcuts="Control+K Meta+K /"
              >
                <Search className="h-4 w-4 text-dharma-text" aria-hidden="true" />
                <kbd className="kbd-hint hidden 2xl:inline rounded-md bg-dharma-text/[0.07] px-1.5 py-0.5 font-sans text-[11px] text-dharma-text-secondary">
                  {shortcutLabel}
                </kbd>
              </button>{' '}

              {/* Desktop Language Toggle */}
              <LanguageToggle className="hidden lg:inline-flex" preference={preference} setPreference={setPreference} />

              {/* Wide screens show both themes side by side; narrower ones use the icon menu below. */}
              <div className="hidden min-[1800px]:inline-block">
                <ThemeToggle />
              </div>

              {/* Reading Lite, Data Saver and Low Energy; the panel loads on the first press. */}
              <HeaderQuietModes />

              {/* ── Phone controls (44px targets): theme and menu. Search lives in the tab bar below. ── */}
              {/* 1. Theme Button */}
              <HeaderThemeMenu
                theme={theme}
                themeTouched={themeTouched}
                onSelectTheme={handleSelectTheme}
              />

              {/* 2. Menu Button */}
              <button
                ref={menuButtonRef}
                type="button"
                onClick={handleToggleDrawer}
                onPointerEnter={() => void loadMobileNavDrawer()}
                onPointerDown={() => void loadMobileNavDrawer()}
                onFocus={() => void loadMobileNavDrawer()}
                className={`apple-icon-button lg:hidden h-11 w-11 min-h-[44px] min-w-[44px] ${
                  drawerOpen ? 'text-dharma-saffron' : ''
                }`}
                aria-label={drawerOpen ? 'नेविगेशन मेनू बंद करें' : 'नेविगेशन मेनू खोलें'}
                aria-expanded={drawerOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {drawerOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Progress Indicator Bar */}
        <div aria-hidden="true" className="nav-progress absolute inset-x-0 bottom-0 h-px bg-dharma-saffron/70" />
      </nav>

      {/* ── Accessible Navigation Drawer ─────────────────────────────────── */}
      {drawerMounted && (
        <MobileNavDrawer
          open={drawerOpen}
          onClose={handleCloseDrawer}
          menuButtonRef={menuButtonRef}
          drawerSections={drawerSections}
          isActive={isActive}
          shortcutLabel={shortcutLabel}
          onOpenSearch={handleOpenSearchModal}
          preference={preference}
          setPreference={setPreference}
        />
      )}

      {/* ── Mobile Bottom Navigation Bar ─────────────────────────────────── */}
      <MobileBottomTabBar
        isActive={isActive}
        bookmarkCount={bookmarkCount}
        onOpenSearch={handleOpenSearchModal}
      />

      {/* Global Search Modal Lazy Mount */}
      {searchMounted && (
        <GlobalSearchModal
          isOpen={searchOpen}
          initialQuery={searchQuery}
          anchor={searchAnchor}
          onClose={() => setSearchOpen(false)}
        />
      )}
    </>
  );
}

export { SiteNav as GlobalHeader };
