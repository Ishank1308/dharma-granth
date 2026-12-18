'use client';

import Image from 'next/image';
import Link from '@/app/components/SiteLink';
import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent, type RefObject } from 'react';
import { Check, ChevronRight, Search, Settings2, X } from 'lucide-react';
import { usePresence } from '@/app/components/motion/usePresence';
import {
  LANGUAGE_OPTIONS,
  type LanguagePreference,
} from '@/lib/useLanguagePreference';
import { triggerTactileFeedback } from '@/lib/haptics-lazy';
import {
  discoveryGroups,
  type DrawerItem,
} from './nav-data';

export function MobileNavDrawer({
  open,
  onClose,
  menuButtonRef,
  drawerSections,
  isActive,
  shortcutLabel,
  onOpenSearch,
  preference,
  setPreference,
}: {
  open: boolean;
  onClose: () => void;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  drawerSections: DrawerItem[];
  isActive: (href: string) => boolean;
  shortcutLabel: string;
  onOpenSearch: () => void;
  preference: LanguagePreference;
  setPreference: (pref: LanguagePreference) => void;
}) {
  const drawer = usePresence(open, 200);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerCloseBtnRef = useRef<HTMLButtonElement>(null);
  const langRadioRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Background scroll lock & layout shift prevention
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [open]);

  // Close the drawer automatically if the viewport widens past the lg breakpoint so desktop scroll lock cannot stick.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleViewport = () => {
      if (mq.matches) onClose();
    };
    handleViewport();
    mq.addEventListener('change', handleViewport);
    return () => mq.removeEventListener('change', handleViewport);
  }, [open, onClose]);

  // Focus trapping and Escape key support for navigation drawer
  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      drawerCloseBtnRef.current?.focus();
    }, 50);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        if (!drawerRef.current) return;
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !drawerRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last?.focus();
          }
        } else {
          if (document.activeElement === last || !drawerRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first?.focus();
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose, menuButtonRef]);

  if (!drawer.mounted) return null;

  const drawerHrefs = new Set(drawerSections.map((s) => s.href));
  const groupsWithUniqueItems = discoveryGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !drawerHrefs.has(item.href)),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="lg:hidden">
      {/* Backdrop Overlay */}
      <div
        data-closing={drawer.closing || undefined}
        onClick={onClose}
        className="chrome-fade fixed inset-0 z-[60] bg-stone-950/65 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Slide-out Drawer Panel */}
      <div
        ref={drawerRef}
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="मोबाइल नेविगेशन मेनू"
        data-closing={drawer.closing || undefined}
        className="chrome-sheet material-thick fixed inset-y-0 right-0 z-[70] flex w-full max-w-[360px] flex-col rounded-l-panel border-l border-separator/80 sm:max-w-md"
        style={{
          paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0.75rem))',
          paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 1rem))',
        }}
      >
        {/* Specular top edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-separator-strong/80 to-transparent"
        />

        {/* Drawer Top Header */}
        <div className="flex items-center justify-between border-b border-separator/80 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="chrome-press flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-pill bg-saffron-50 shadow-hairline ring-1 ring-separator-strong dark:bg-surface-elevated">
              <Image src="/logo-mark.webp" alt="" width={36} height={36} className="h-full w-full object-cover" />
            </span>
            <div>
              <h2 className="font-serif text-callout font-bold leading-tight text-label-primary">
                Dharma Granth
              </h2>
              <p lang="hi" className="font-devanagari text-footnote text-label-tertiary">
                ज्ञान, साधना व वैदिक दर्शन
              </p>
            </div>
          </div>

          {/* Close Button (≥ 44px touch target) */}
          <button
            ref={drawerCloseBtnRef}
            type="button"
            onClick={onClose}
            className="chrome-press flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-field border border-separator/80 bg-fill-quaternary text-label-primary transition-colors duration-fast hover:bg-tint-fill hover:text-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tint/50"
            aria-label="नेविगेशन बंद करें (Esc)"
            title="नेविगेशन बंद करें (Esc)"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-4 py-3 sm:px-6">
          {/* Quick Search Card (≥ 44px target) */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="chrome-press flex min-h-[48px] w-full items-center justify-between rounded-field border border-separator/80 bg-fill-quaternary/80 px-3.5 text-footnote font-semibold text-label-secondary shadow-hairline transition-colors duration-fast hover:border-tint/50 hover:bg-fill-tertiary hover:text-label-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tint/50"
          >
            <div className="flex items-center gap-2.5">
              <Search className="h-4 w-4 text-saffron-600 dark:text-saffron-400" aria-hidden="true" />
              <span lang="hi" className="font-devanagari text-subhead">ग्रंथ, श्लोक या विषय खोजें...</span>
            </div>
            <kbd className="kbd-hint rounded-chip border border-separator bg-surface-raised/80 px-2 py-0.5 font-mono text-caption-2 text-label-tertiary">
              {shortcutLabel}
            </kbd>
          </button>

          {/* ── Main Navigation Sections ─────────────────────────── */}
          <section aria-labelledby="drawer-nav-heading">
            <div className="mb-2 flex items-center justify-between px-1">
              <h3
                id="drawer-nav-heading"
                className="text-footnote font-bold text-label-tertiary"
              >
                <span data-bi="en" className="text-caption-2 uppercase tracking-wider">Navigation</span>
                <span data-bi="sep"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">मुख्य अनुभाग</span>
              </h3>
            </div>

            <div className="space-y-1">
              {drawerSections.map((item) => {
                const hasMoreSpecificMatch = drawerSections.some(
                  (other) =>
                    other.id !== item.id &&
                    other.href.length > item.href.length &&
                    other.href.startsWith(item.href) &&
                    isActive(other.href),
                );
                const active = isActive(item.href) && !hasMoreSpecificMatch;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={`chrome-press group relative flex min-h-[48px] items-center justify-between rounded-field px-3 py-2 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tint/50 ${
                      active
                        ? 'border border-saffron-500/35 bg-tint-fill font-bold text-saffron-900 shadow-hairline dark:text-saffron-300'
                        : 'border border-transparent text-label-primary hover:border-separator/70 hover:bg-fill-quaternary'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control transition-colors duration-fast ${
                          active
                            ? 'bg-gradient-to-br from-saffron-500 to-amber-600 text-on-tint shadow-hairline'
                            : 'border border-separator/70 bg-fill-quaternary text-label-tertiary group-hover:text-tint'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>

                      <div className="flex min-w-0 flex-col">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span data-bi="en" className="truncate text-subhead font-bold">
                            {item.labelEn}
                          </span>
                          <span data-bi="sep" aria-hidden="true" className="hidden text-footnote font-normal text-label-tertiary min-[380px]:inline">·</span>
                          <span lang="hi" data-bi="hi" data-bi-lead className="hidden truncate font-devanagari text-footnote font-normal text-label-tertiary min-[380px]:inline">{item.label}</span>
                        </div>
                        <span lang="hi" className="truncate font-devanagari text-footnote font-normal text-label-tertiary">
                          {item.description}
                        </span>
                      </div>
                    </div>

                    <div className="ml-2 flex shrink-0 items-center gap-2">
                      <ChevronRight
                        className={`h-4 w-4 transition-transform duration-fast ${
                          active
                            ? 'translate-x-0.5 text-tint'
                            : 'text-label-tertiary group-hover:translate-x-0.5 group-hover:text-label-primary'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* ── Language (the theme button sits in the bar itself) ─────────────── */}
          <section
            aria-labelledby="drawer-settings-heading"
            className="space-y-4 rounded-card border border-separator/80 bg-fill-quaternary/70 p-3.5"
          >
            <div className="flex items-center justify-between">
              <h3
                id="drawer-settings-heading"
                className="flex items-center gap-1.5 text-footnote font-bold text-label-tertiary"
              >
                <Settings2 className="h-3.5 w-3.5 text-saffron-600 dark:text-saffron-400" aria-hidden="true" />
                <span>
                  <span data-bi="en" className="text-caption-2 uppercase tracking-wider">Language</span>
                  <span data-bi="sep"> · </span>
                  <span lang="hi" data-bi="hi" className="font-devanagari">भाषा</span>
                </span>
              </h3>
            </div>

            {/* Language Selector (≥ 44px touch targets) */}
            <div>
              <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="भाषा प्राथमिकता">
                {LANGUAGE_OPTIONS.map((opt, idx) => {
                  const isSelected = opt.id === preference;
                  const handleLangRadioKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
                    let next = idx;
                    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % LANGUAGE_OPTIONS.length;
                    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + LANGUAGE_OPTIONS.length) % LANGUAGE_OPTIONS.length;
                    else if (e.key === 'Home') next = 0;
                    else if (e.key === 'End') next = LANGUAGE_OPTIONS.length - 1;
                    else return;
                    e.preventDefault();
                    setPreference(LANGUAGE_OPTIONS[next].id as LanguagePreference);
                    triggerTactileFeedback('light', 'softTap');
                    langRadioRefs.current[next]?.focus();
                  };
                  return (
                    <button
                      key={opt.id}
                      ref={(el) => {
                        langRadioRefs.current[idx] = el;
                      }}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      tabIndex={isSelected ? 0 : -1}
                      onKeyDown={handleLangRadioKeyDown}
                      onClick={() => {
                        setPreference(opt.id as LanguagePreference);
                        triggerTactileFeedback('light', 'softTap');
                      }}
                      className={`chrome-press focus-ring flex min-h-[44px] flex-col justify-center rounded-field px-2.5 py-2 text-left transition-colors duration-fast ${
                        isSelected
                          ? 'border border-saffron-500/45 bg-tint-fill font-bold text-saffron-800 shadow-hairline dark:text-saffron-200'
                          : 'border border-separator/80 bg-surface-raised/80 text-label-primary hover:border-tint/40 hover:bg-fill-tertiary'
                      }`}
                    >
                      <div className="flex items-center justify-between text-footnote">
                        <span className="font-devanagari font-semibold">{opt.shortLabel}</span>
                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-tint" aria-hidden="true" />
                        )}
                      </div>
                      <span className="truncate font-devanagari text-footnote text-label-tertiary">
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </section>

          {/* De-duplicated Reference Links */}
          <section aria-labelledby="drawer-discover-heading" className="pt-2">
            <h3
              id="drawer-discover-heading"
              className="mb-2 px-1 text-footnote font-bold text-label-tertiary"
            >
              <span>
                <span data-bi="en" className="text-caption-2 uppercase tracking-wider">More Reference</span>
                <span data-bi="sep"> · </span>
                <span lang="hi" data-bi="hi" className="font-devanagari">अतिरिक्त संदर्भ व साधन</span>
              </span>
            </h3>
            <div className="space-y-3">
              {groupsWithUniqueItems.map((group) => {
                const GroupIcon = group.icon;
                return (
                  <div key={group.name} className="space-y-1.5">
                    <div className="flex items-center gap-1.5 px-1 text-footnote font-semibold text-saffron-700 dark:text-saffron-300">
                      <GroupIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span data-bi="en" className="text-caption-2 uppercase tracking-wider">{group.nameEn}</span>
                      <span data-bi="sep" aria-hidden="true">·</span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">{group.name}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={onClose}
                          className={`chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-field border px-3 py-2 text-footnote font-semibold transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tint/50 ${
                            isActive(item.href)
                              ? 'border-saffron-500/45 bg-tint-fill font-bold text-saffron-800 dark:text-saffron-300'
                              : 'border-separator/80 bg-fill-quaternary text-label-secondary hover:border-tint/40 hover:bg-fill-tertiary hover:text-label-primary'
                          }`}
                        >
                          <span data-bi="en">{item.labelEn}</span>{' '}
                          <span lang="hi" data-bi="hi" className="font-devanagari font-normal">{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="border-t border-separator/70 pt-3 text-center">
            <p lang="sa" className="font-devanagari text-footnote text-label-tertiary">
              ॐ असतो मा सद्गमय · तमसो मा ज्योतिर्गमय
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
