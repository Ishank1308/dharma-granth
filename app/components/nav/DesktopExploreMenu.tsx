'use client';

import Link from '@/app/components/SiteLink';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { usePresence } from '@/app/components/motion/usePresence';
import {
  desktopDiscoveryItems,
  desktopPersonalItems,
  discoveryGroups,
} from './nav-data';

export function DesktopExploreMenu({
  pathname,
  isActive,
}: {
  pathname: string | null;
  isActive: (href: string) => boolean;
}) {
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const discoverRef = useRef<HTMLDivElement>(null);
  const discoverButtonRef = useRef<HTMLButtonElement>(null);
  const discoverMenu = usePresence(discoverOpen, 140);

  const discoveryIsActive = desktopDiscoveryItems.some((item) => isActive(item.href));

  useEffect(() => {
    setDiscoverOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!discoverOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setDiscoverOpen(false);
      discoverButtonRef.current?.focus();
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [discoverOpen]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (!discoverRef.current?.contains(event.target as Node)) {
        setDiscoverOpen(false);
      }
    }
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, []);

  return (
    <div
      className="relative"
      ref={discoverRef}
      onBlur={(e) => {
        if (!discoverRef.current?.contains(e.relatedTarget as Node | null)) {
          setDiscoverOpen(false);
        }
      }}
    >
      <button
        ref={discoverButtonRef}
        type="button"
        onClick={() => setDiscoverOpen((open) => !open)}
        className={`flex items-center gap-1 rounded-lg px-2.5 py-2 text-footnote transition-colors 2xl:px-3 ${
          discoveryIsActive || discoverOpen
            ? 'font-semibold text-dharma-text'
            : 'text-dharma-text/65 hover:text-dharma-text'
        }`}
        aria-expanded={discoverOpen}
        aria-controls="desktop-discovery-menu"
        aria-haspopup="true"
      >
        <span data-bi="en">Explore</span>{' '}
        <span lang="hi" data-bi="hi" data-bi-lead className="hidden font-devanagari text-[12.5px] text-dharma-muted 2xl:inline">
          अन्वेषण
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${discoverOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {discoverMenu.mounted && (
        <div
          id="desktop-discovery-menu"
          data-closing={discoverMenu.closing || undefined}
          className="chrome-pop fixed left-1/2 top-[3.5rem] -translate-x-1/2 w-[min(46rem,calc(100vw-2rem))] max-h-[calc(100dvh-4.5rem)] overflow-y-auto rounded-2xl border border-dharma-border/80 bg-surface-elevated p-4 shadow-2xl z-50 divide-y divide-dharma-border/60"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pb-3">
            {discoveryGroups.map((group) => {
              const GroupIcon = group.icon;
              return (
                <div key={group.name} className="space-y-1.5">
                  <div className="flex items-start gap-1.5 px-2 pb-1 text-[11px] font-bold text-saffron-700 dark:text-saffron-300">
                    <GroupIcon className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="min-w-0">
                      <span data-bi="en" className="block uppercase tracking-wider">{group.nameEn}</span>
                      <span lang="hi" data-bi="hi" className="block font-devanagari font-semibold">{group.name}</span>
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setDiscoverOpen(false)}
                          className={`group flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-all ${
                            isActive(item.href)
                              ? 'bg-saffron-500/15 text-saffron-800 shadow-[inset_0_1px_0_var(--glass-specular-top)] dark:bg-saffron-950/50 dark:text-saffron-300'
                              : 'hover:bg-dharma-bg/65 hover:shadow-[inset_0_1px_0_var(--glass-specular-top)]'
                          }`}
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center text-dharma-muted group-hover:text-saffron-600">
                            <ItemIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="block text-xs font-bold text-dharma-text">
                              {item.labelEn}
                            </span>
                            <span lang="hi" className="mt-0.5 block font-devanagari text-[11px] text-dharma-muted line-clamp-1">
                              {item.label}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="pt-2.5 flex flex-wrap items-center justify-between gap-1.5 px-1">
            <div className="flex flex-wrap gap-1.5">
              {desktopPersonalItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDiscoverOpen(false)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-dharma-muted transition hover:bg-dharma-bg hover:text-saffron-700 dark:hover:text-saffron-300"
                >
                  <span data-bi="en">{item.labelEn}</span>{' '}
                  <span lang="hi" data-bi="hi" className="font-devanagari font-normal">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
