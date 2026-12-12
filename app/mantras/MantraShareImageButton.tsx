'use client';

import { useCallback } from 'react';
import type { SacredMantra } from '@/data/mantras';
import { ShareImageButton } from '@/app/components/share/ShareImageButton';
import { mantraSharePassages } from '@/lib/sacred-share';

/** "Share as image" for one mantra: the whole text when it is short, one verse at a time when it is long. */
export function MantraShareImageButton({
  mantra,
  url,
  compact = false,
  className,
}: {
  mantra: SacredMantra;
  url: string;
  compact?: boolean;
  className?: string;
}) {
  const passages = useCallback(() => mantraSharePassages(mantra, url), [mantra, url]);
  return (
    <ShareImageButton
      passages={passages}
      label={`Share ${mantra.title} as an image`}
      heading="Share this mantra"
      headingHi="साझा करने हेतु सुंदर मन्त्र चित्र बनाएं"
      compact={compact}
      className={className}
    />
  );
}
