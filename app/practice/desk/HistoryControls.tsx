'use client';

import { useEffect, useState } from 'react';
import { PauseCircle, PlayCircle, Trash2 } from 'lucide-react';
import { clearHistory, isHistoryPaused, setHistoryPaused } from '@/lib/reading-history';

const btn =
  'focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-dharma-border bg-dharma-card px-3 text-sm font-semibold text-dharma-text hover:border-saffron-400';

/**
 * Controls for the reading history only: pause and clear.
 * The history holds chapters and the verse last open, never notes. `onChange`
 * lets the page re-read the list after a clear.
 */
export function HistoryControls({ onChange }: { onChange: () => void }) {
  const [paused, setPaused] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => setPaused(isHistoryPaused()), []);

  const toggle = () => {
    const next = !paused;
    setHistoryPaused(next);
    setPaused(next);
    setMsg(next ? 'History paused. New reading is not recorded.' : 'History resumed.');
  };

  const clear = () => {
    if (!window.confirm('Remove your whole reading history from this browser? Saved verses and notes are not affected.')) return;
    const n = clearHistory();
    setMsg(`${n} ${n === 1 ? 'entry' : 'entries'} removed.`);
    onChange();
  };

  return (
    <div className="mt-3 border-t border-dharma-border/60 pt-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={toggle} aria-pressed={paused} className={btn}>
          {paused ? <PlayCircle className="h-4 w-4" aria-hidden="true" /> : <PauseCircle className="h-4 w-4" aria-hidden="true" />}
          {paused ? 'Resume history' : 'Pause history'}
        </button>
        <button type="button" onClick={clear} className={btn}><Trash2 className="h-4 w-4" aria-hidden="true" /> Clear history</button>
      </div>
      {paused && <p className="mt-2 text-sm text-dharma-muted">History is paused. Your existing entries stay until you remove them.</p>}
      <p role="status" aria-live="polite" className="mt-1 min-h-[1.25rem] text-sm text-dharma-muted">{msg}</p>
    </div>
  );
}
