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
        className={`chrome-press tap-halo flex items-center gap-1 rounded-pill px-3 py-1.5 text-footnote transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tint/50 2xl:px-3.5 ${
          discoveryIsActive || discoverOpen
            ? 'bg-surface-raised/90 font-semibold text-label-primary shadow-hairline ring-1 ring-separator/80'
            : 'text-label-secondary hover:bg-fill-tertiary hover:text-label-primary'
        }`}
        aria-expanded={discoverOpen}
        aria-controls="desktop-discovery-menu"
        aria-haspopup="true"
      >
        <span data-bi="en">Explore</span>{' '}
        <span lang="hi" data-bi="hi" data-bi-lead className="hidden font-devanagari text-footnote text-label-tertiary 2xl:inline">
          अन्वेषण
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-fast ${discoverOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {discoverMenu.mounted && (
        <div
          id="desktop-discovery-menu"
          data-closing={discoverMenu.closing || undefined}
          className="chrome-pop material-thick fixed left-1/2 top-[3.5rem] z-50 max-h-[calc(100dvh-4.5rem)] w-[min(46rem,calc(100vw-2rem))] -translate-x-1/2 overflow-y-auto rounded-panel border border-separator/80 p-4"
        >
          {/* Specular top edge highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-separator-strong/80 to-transparent"
          />
          <div className="grid grid-cols-1 gap-3.5 pb-3 md:grid-cols-3">
            {discoveryGroups.map((group) => {
              const GroupIcon = group.icon;
              return (
                <div key={group.name} className="space-y-1.5">
                  <div className="flex items-start gap-1.5 px-2.5 pb-1 font-bold text-saffron-700 dark:text-saffron-300">
                    <GroupIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="min-w-0">
                      <span data-bi="en" className="block text-caption-2 uppercase tracking-wider">{group.nameEn}</span>
                      <span lang="hi" data-bi="hi" className="block font-devanagari text-footnote font-semibold">{group.name}</span>
                    </span>
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const ItemIcon = item.icon;
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setDiscoverOpen(false)}
                          className={`chrome-press group flex min-h-[44px] items-center gap-2.5 rounded-field px-2.5 py-2 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tint/50 ${
                            active
                              ? 'bg-tint-fill text-saffron-800 ring-1 ring-saffron-500/30 shadow-hairline dark:text-saffron-300'
                              : 'text-label-primary hover:bg-fill-tertiary hover:ring-1 hover:ring-separator/70'
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-control border transition-colors duration-fast ${
                              active
                                ? 'border-saffron-500/30 bg-saffron-500/15 text-saffron-700 dark:text-saffron-300'
                                : 'border-separator/70 bg-fill-quaternary text-label-tertiary group-hover:text-tint'
                            }`}
                          >
                            <ItemIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="block text-footnote font-semibold text-label-primary">
                              {item.labelEn}
                            </span>
                            <span lang="hi" className="mt-0.5 block line-clamp-1 font-devanagari text-footnote text-label-tertiary">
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
          <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-separator/70 px-1 pt-3">
            <div className="flex flex-wrap gap-1.5">
              {desktopPersonalItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={() => setDiscoverOpen(false)}
                  className="chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-field px-3 py-1.5 text-footnote font-semibold text-label-secondary transition-colors duration-fast hover:bg-fill-tertiary hover:text-saffron-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tint/50 dark:hover:text-saffron-300"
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
