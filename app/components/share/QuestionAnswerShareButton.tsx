'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Share2 } from 'lucide-react';
import { useEverTrue } from '@/lib/use-ever-true';
import type { QuestionAnswerShareData } from './QuestionAnswerShareCard';

const QuestionAnswerShareModal = dynamic(
  () => import('./QuestionAnswerShareModal').then((m) => m.QuestionAnswerShareModal),
  { ssr: false },
);

interface Props {
  data: QuestionAnswerShareData;
  compact?: boolean;
  className?: string;
}

/**
 * Trigger button for sharing an Ask Q&A answer along with its complete verses and
 * explanations inside an auto-expanding manuscript share card.
 */
export function QuestionAnswerShareButton({ data, compact = false, className = '' }: Props) {
  const [open, setOpen] = useState(false);
  const loaded = useEverTrue(open);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-full border border-saffron-500/40 bg-dharma-card px-4 text-sm font-semibold text-saffron-700 shadow-xs transition hover:border-saffron-500 hover:bg-saffron-500/10 dark:text-saffron-300 ${className}`}
      >
        <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          <span data-bi="en">{compact ? 'Share Q&A Card' : 'Share Q&A Card'}</span>{' '}
          <span lang="hi" data-bi="hi" className="font-devanagari font-normal text-dharma-muted">
            {compact ? 'कार्ड साझा करें' : 'संपूर्ण उत्तर-कार्ड साझा करें'}
          </span>
        </span>
      </button>

      {loaded && (
        <QuestionAnswerShareModal isOpen={open} onClose={() => setOpen(false)} data={data} />
      )}
    </>
  );
}
