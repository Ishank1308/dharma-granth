import { NextResponse } from 'next/server';
import { dailyVersePool } from '@/lib/daily-verse-pool';

// Emitted as a static file by `output: 'export'`; /daily-verse/ fetches it once the page has
// loaded, so the Wisdom for Life texts are not part of the page's scripts.
export const dynamic = 'force-static';

export function GET() {
  return NextResponse.json(dailyVersePool());
}
