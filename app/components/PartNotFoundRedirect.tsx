'use client';

import { useEffect } from 'react';

const PART_PATH = /^(\/scripture\/[^/]+\/chapter\/\d+)\/part\/\d+\/?$/;

/**
 * Old links to a chapter part that no longer exists (/scripture/x/chapter/12/part/40/) land on the 404
 * page. Parts are frozen now (lib/chapter-parts.ts), but some part URLs from before that were dropped;
 * send those readers to the chapter, which lists every part, instead of leaving them on a dead end.
 */
export function PartNotFoundRedirect() {
  useEffect(() => {
    const match = PART_PATH.exec(window.location.pathname);
    if (match) window.location.replace(`${match[1]}/${window.location.hash}`);
  }, []);
  return null;
}
