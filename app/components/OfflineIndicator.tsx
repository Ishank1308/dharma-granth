'use client';

import { useEffect, useRef, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { usePresence } from '@/app/components/motion/usePresence';
import { useConnectivity } from '@/lib/useConnectivity';

export function OfflineIndicator() {
  const isOnline = useConnectivity();
  const [showReconnected, setShowReconnected] = useState(false);
  const previousOnline = useRef<boolean | null>(null);

  useEffect(() => {
    const wasOffline = previousOnline.current === false;
    previousOnline.current = isOnline;
    if (isOnline !== true || !wasOffline) return;
    setShowReconnected(true);
    const timer = window.setTimeout(() => setShowReconnected(false), 3500);
    return () => window.clearTimeout(timer);
  }, [isOnline]);

  const isOffline = isOnline === false;
  const offline = usePresence(isOffline);
  const online = usePresence(showReconnected);

  return (
    <>
      {offline.mounted && (
        <div
          key="offline-indicator"
          data-closing={offline.closing || undefined}
          role="status"
          aria-live="polite"
          className="chrome-rise fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5rem)] z-40 mx-auto w-fit rounded-full border border-amber-500/40 bg-stone-900/95 px-4 py-2 text-xs font-semibold text-amber-200 shadow-xl backdrop-blur-md dark:bg-stone-950/95 lg:bottom-6"
        >
          <div className="flex items-center gap-2">
            <WifiOff className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span lang="hi">आप ऑफ़लाइन हैं · सहेजे पृष्ठ उपलब्ध हैं</span>
            <span className="hidden text-[10px] text-amber-300/80 sm:inline" lang="en">
              (Offline Mode)
            </span>
          </div>
        </div>
      )}

      {online.mounted && (
        <div
          key="online-indicator"
          data-closing={online.closing || undefined}
          role="status"
          aria-live="polite"
          className="chrome-rise fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5rem)] z-40 mx-auto w-fit rounded-full border border-emerald-500/40 bg-stone-900/95 px-4 py-2 text-xs font-semibold text-emerald-300 shadow-xl backdrop-blur-md dark:bg-stone-950/95 lg:bottom-6"
        >
          <div className="flex items-center gap-2">
            <Wifi className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span lang="hi">इंटरनेट पुनः जुड़ गया</span>
            <span className="hidden text-[10px] text-emerald-300/80 sm:inline" lang="en">
              (Connected)
            </span>
          </div>
        </div>
      )}
    </>
  );
}
