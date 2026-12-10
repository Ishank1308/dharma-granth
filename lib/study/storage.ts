/**
 * High-Performance Client-Side Personal Study Storage Repository
 * Built on top of IndexedDB v2 (dharma_granth_db_v1 v2) with fallback buffering.
 * 
 * 100% Client-Side, Local-First, Zero-Server.
 */

import { getGranthDB } from '@/lib/db/granth-indexeddb';
import type {
  JournalEntry,
  PersonalAnnotation,
  SavedVerse,
  PersonalCollection,
  ReadingPosition,
  ReadingHistoryEntry,
  OfflineReadingPack,
  DharmaStudyBackupV2,
} from './types';

export const STUDY_UPDATE_CHANNEL = 'dharma-study-updates';
export const STUDY_UPDATE_STORAGE_KEY = 'dharma-study-update-signal';
const MAX_READING_HISTORY = 1000;

const STUDY_BACKUP_STORES = [
  'study_collections',
  'saved_verses',
  'personal_annotations',
  'journal_entries',
  'reading_history',
  'reading_positions',
] as const;

let studyUpdateChannel: BroadcastChannel | null = null;

function awaitTx(tx: IDBTransaction, errMsg = 'IndexedDB transaction failed'): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error(errMsg));
    tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
  });
}

export function safeTime(iso?: string): number {
  const t = iso ? Date.parse(iso) : 0;
  return Number.isFinite(t) ? t : 0;
}

export function sortByDescTime<T>(items: T[], getIso: (item: T) => string | undefined): T[] {
  return items
    .map((item) => ({ item, time: safeTime(getIso(item)) }))
    .sort((a, b) => b.time - a.time)
    .map((entry) => entry.item);
}

// Default Builtin Collections
export const DEFAULT_STUDY_COLLECTIONS: PersonalCollection[] = [
  {
    id: 'read-later',
    name: 'Read Later',
    nameHi: 'बाद में पढ़ें',
    description: 'Verses queued for deeper contemplation.',
    colourToken: 'from-amber-500 to-orange-500',
    icon: 'clock',
    isBuiltin: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'favourites',
    name: 'Favourites',
    nameHi: 'प्रिय श्लोक',
    description: 'Verses that deeply illuminate your inner journey.',
    colourToken: 'from-rose-500 to-pink-500',
    icon: 'heart',
    isBuiltin: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'daily-reflection',
    name: 'Daily Contemplation',
    nameHi: 'नित्य मनन',
    description: 'Core verses for daily svādhyāya meditation.',
    colourToken: 'from-saffron-500 to-amber-600',
    icon: 'sun',
    isBuiltin: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'duty-and-courage',
    name: 'Duty & Courage',
    nameHi: 'कर्तव्य व धैर्य',
    description: 'Verses on svadharma, resolute action, and steadfastness.',
    colourToken: 'from-emerald-500 to-teal-600',
    icon: 'shield',
    isBuiltin: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'moksha-and-peace',
    name: 'Moksha & Inner Peace',
    nameHi: 'मोक्ष व शांति',
    description: 'Verses on detachment, non-duality, and transcendental freedom.',
    colourToken: 'from-indigo-500 to-purple-600',
    icon: 'sparkles',
    isBuiltin: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function notifyChange(storeName: string, action: 'save' | 'delete' | 'wipe', id?: string) {
  if (typeof window !== 'undefined') {
    const timestamp = Date.now();
    window.dispatchEvent(
      new CustomEvent('dharma-study-updated', {
        detail: { store: storeName, action, id, timestamp },
      })
    );

    const signal = { store: storeName, action, timestamp };
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        studyUpdateChannel ??= new BroadcastChannel(STUDY_UPDATE_CHANNEL);
        studyUpdateChannel.postMessage(signal);
        return;
      }
    } catch {
      // Use the storage event fallback when BroadcastChannel is unavailable.
    }

    try {
      window.localStorage.setItem(STUDY_UPDATE_STORAGE_KEY, JSON.stringify(signal));
      window.localStorage.removeItem(STUDY_UPDATE_STORAGE_KEY);
    } catch {
      // Storage may be disabled; same-tab updates still work through the event above.
    }
  }
}

// ── 1. JOURNAL ENTRIES ─────────────────────────────────────────────────────

export async function saveJournalEntry(entry: JournalEntry): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('journal_entries', 'readwrite');
  tx.objectStore('journal_entries').put(entry);
  await awaitTx(tx, 'Failed to save journal entry');
  notifyChange('journal_entries', 'save', entry.id);
}

export async function getJournalEntry(id: string): Promise<JournalEntry | null> {
  const db = await getGranthDB();
  const tx = db.transaction('journal_entries', 'readonly');
  const request = tx.objectStore('journal_entries').get(id);
  return new Promise((resolve) => {
    request.onsuccess = () => resolve((request.result as JournalEntry) || null);
    request.onerror = () => resolve(null);
  });
}

export async function getAllJournalEntries(): Promise<JournalEntry[]> {
  try {
    const db = await getGranthDB();
    const tx = db.transaction('journal_entries', 'readonly');
    const request = tx.objectStore('journal_entries').getAll();
    return new Promise((resolve) => {
      request.onsuccess = () => {
        const results = (request.result as JournalEntry[]) || [];
        resolve(sortByDescTime(results, (r) => r.createdAt));
      };
      request.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function deleteJournalEntry(id: string): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('journal_entries', 'readwrite');
  tx.objectStore('journal_entries').delete(id);
  await awaitTx(tx, 'Failed to delete journal entry');
  notifyChange('journal_entries', 'delete', id);
}

/** Restore only private journal entries. Replace clears and writes in one transaction. */
export async function restoreJournalEntries(
  entries: readonly JournalEntry[],
  mode: 'merge' | 'replace',
): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('journal_entries', 'readwrite');
  const store = tx.objectStore('journal_entries');
  if (mode === 'replace') store.clear();
  entries.forEach((entry) => store.put(entry));

  await awaitTx(tx, 'Could not restore journal entries');
  notifyChange('journal_entries', mode === 'replace' ? 'wipe' : 'save');
}

/** Clear the private journal without touching notes, bookmarks, or reading history. */
export async function clearJournalEntries(): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('journal_entries', 'readwrite');
  tx.objectStore('journal_entries').clear();
  await awaitTx(tx, 'Could not clear journal entries');
  notifyChange('journal_entries', 'wipe');
}

// ── 2. PERSONAL VERSE ANNOTATIONS ──────────────────────────────────────────

export async function saveAnnotation(anno: PersonalAnnotation): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('personal_annotations', 'readwrite');
  tx.objectStore('personal_annotations').put(anno);
  await awaitTx(tx, 'Failed to save annotation');
  notifyChange('personal_annotations', 'save', anno.id);
}

export async function getAnnotationForVerse(
  scriptureId: string,
  chapterId: number,
  verseId: string | number
): Promise<PersonalAnnotation | null> {
  try {
    const db = await getGranthDB();
    const tx = db.transaction('personal_annotations', 'readonly');
    const index = tx.objectStore('personal_annotations').index('scripture_chapter_verse');
    const request = index.getAll(IDBKeyRange.only([scriptureId, chapterId, verseId]));
    return new Promise((resolve) => {
      request.onsuccess = () => {
        const results = (request.result as PersonalAnnotation[]) || [];
        // Return latest active note
        const active = results.filter((r) => r.status === 'active');
        const sorted = sortByDescTime(active, (r) => r.updatedAt);
        resolve(sorted[0] || null);
      };
      request.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function getAllAnnotations(): Promise<PersonalAnnotation[]> {
  try {
    const db = await getGranthDB();
    const tx = db.transaction('personal_annotations', 'readonly');
    const request = tx.objectStore('personal_annotations').getAll();
    return new Promise((resolve) => {
      request.onsuccess = () => {
        const results = (request.result as PersonalAnnotation[]) || [];
        resolve(results.filter((r) => r.status === 'active'));
      };
      request.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function deleteAnnotation(id: string): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('personal_annotations', 'readwrite');
  tx.objectStore('personal_annotations').delete(id);
  await awaitTx(tx, 'Failed to delete annotation');
  notifyChange('personal_annotations', 'delete', id);
}

// ── 3. SAVED VERSES & SMART COLLECTIONS ────────────────────────────────────

export async function saveVerseBookmark(saved: SavedVerse): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('saved_verses', 'readwrite');
  tx.objectStore('saved_verses').put(saved);
  await awaitTx(tx, 'Failed to save verse bookmark');
  notifyChange('saved_verses', 'save', saved.id);
}

export async function getSavedVerse(
  scriptureId: string,
  chapterId: number,
  verseId: string | number
): Promise<SavedVerse | null> {
  const id = `saved:${scriptureId}:${chapterId}:${verseId}`;
  try {
    const db = await getGranthDB();
    const tx = db.transaction('saved_verses', 'readonly');
    const request = tx.objectStore('saved_verses').get(id);
    return new Promise((resolve) => {
      request.onsuccess = () => resolve((request.result as SavedVerse) || null);
      request.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function getAllSavedVerses(): Promise<SavedVerse[]> {
  try {
    const db = await getGranthDB();
    const tx = db.transaction('saved_verses', 'readonly');
    const request = tx.objectStore('saved_verses').getAll();
    return new Promise((resolve) => {
      request.onsuccess = () => {
        const results = (request.result as SavedVerse[]) || [];
        resolve(sortByDescTime(results, (r) => r.savedAt));
      };
      request.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function deleteSavedVerse(id: string): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('saved_verses', 'readwrite');
  tx.objectStore('saved_verses').delete(id);
  await awaitTx(tx, 'Failed to delete saved verse');
  notifyChange('saved_verses', 'delete', id);
}

export async function saveCollection(collection: PersonalCollection): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('study_collections', 'readwrite');
  tx.objectStore('study_collections').put(collection);
  await awaitTx(tx, 'Failed to save collection');
  notifyChange('study_collections', 'save', collection.id);
}

export async function getAllCollections(): Promise<PersonalCollection[]> {
  try {
    const db = await getGranthDB();
    const tx = db.transaction('study_collections', 'readonly');
    const request = tx.objectStore('study_collections').getAll();
    return new Promise((resolve) => {
      request.onsuccess = () => {
        const stored = (request.result as PersonalCollection[]) || [];
        const map = new Map<string, PersonalCollection>();
        // Ensure default builtins are always present
        DEFAULT_STUDY_COLLECTIONS.forEach((c) => map.set(c.id, c));
        stored.forEach((c) => map.set(c.id, c));
        resolve(Array.from(map.values()));
      };
      request.onerror = () => resolve(DEFAULT_STUDY_COLLECTIONS);
    });
  } catch {
    return DEFAULT_STUDY_COLLECTIONS;
  }
}

export async function deleteCollection(id: string): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('study_collections', 'readwrite');
  tx.objectStore('study_collections').delete(id);
  await awaitTx(tx, 'Failed to delete collection');
  notifyChange('study_collections', 'delete', id);
}

// ── 4. READING POSITIONS & HISTORY ─────────────────────────────────────────

export async function saveReadingPosition(pos: ReadingPosition): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('reading_positions', 'readwrite');
  tx.objectStore('reading_positions').put(pos);
  await awaitTx(tx, 'Failed to save reading position');
  notifyChange('reading_positions', 'save', pos.scriptureId);
}

export async function getReadingPosition(scriptureId: string): Promise<ReadingPosition | null> {
  try {
    const db = await getGranthDB();
    const tx = db.transaction('reading_positions', 'readonly');
    const request = tx.objectStore('reading_positions').get(scriptureId);
    return new Promise((resolve) => {
      request.onsuccess = () => resolve((request.result as ReadingPosition) || null);
      request.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function getAllReadingPositions(): Promise<ReadingPosition[]> {
  try {
    const db = await getGranthDB();
    const tx = db.transaction('reading_positions', 'readonly');
    const request = tx.objectStore('reading_positions').getAll();
    return new Promise((resolve) => {
      request.onsuccess = () => {
        const results = (request.result as ReadingPosition[]) || [];
        resolve(sortByDescTime(results, (r) => r.updatedAt));
      };
      request.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function recordReadingHistory(entry: ReadingHistoryEntry): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('reading_history', 'readwrite');
  const store = tx.objectStore('reading_history');
  const putReq = store.put(entry);

  putReq.onsuccess = () => {
    const countReq = store.count();
    countReq.onsuccess = () => {
      let excess = countReq.result - MAX_READING_HISTORY;
      if (excess <= 0) return;
      const cursorReq = store.index('visitedAt').openKeyCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor && excess > 0) {
          store.delete(cursor.primaryKey);
          excess--;
          cursor.continue();
        }
      };
    };
  };

  await awaitTx(tx, 'Failed to record reading history');
  notifyChange('reading_history', 'save', entry.id);
}

export async function getAllReadingHistory(limit = 100): Promise<ReadingHistoryEntry[]> {
  try {
    const db = await getGranthDB();
    const tx = db.transaction('reading_history', 'readonly');
    const request = tx.objectStore('reading_history').getAll();
    return new Promise((resolve) => {
      request.onsuccess = () => {
        const results = (request.result as ReadingHistoryEntry[]) || [];
        resolve(sortByDescTime(results, (r) => r.visitedAt).slice(0, limit));
      };
      request.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function clearReadingHistory(): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('reading_history', 'readwrite');
  tx.objectStore('reading_history').clear();
  await awaitTx(tx, 'Failed to clear reading history');
  notifyChange('reading_history', 'wipe');
}

// ── 5. OFFLINE READING PACKS ───────────────────────────────────────────────

export async function saveOfflinePack(pack: OfflineReadingPack): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('offline_packs', 'readwrite');
  tx.objectStore('offline_packs').put(pack);
  await awaitTx(tx, 'Failed to save offline pack');
  notifyChange('offline_packs', 'save', pack.id);
}

export async function getAllOfflinePacks(): Promise<OfflineReadingPack[]> {
  try {
    const db = await getGranthDB();
    const tx = db.transaction('offline_packs', 'readonly');
    const request = tx.objectStore('offline_packs').getAll();
    return new Promise((resolve) => {
      request.onsuccess = () => resolve((request.result as OfflineReadingPack[]) || []);
      request.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function deleteOfflinePack(id: string): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction('offline_packs', 'readwrite');
  tx.objectStore('offline_packs').delete(id);
  await awaitTx(tx, 'Failed to delete offline pack');
  notifyChange('offline_packs', 'delete', id);
}

// ── 6. COMPREHENSIVE BACKUP & ZERO-SERVER RESTORE ──────────────────────────

export async function exportFullStudyBackup(): Promise<DharmaStudyBackupV2> {
  const [collections, savedVerses, annotations, journal, readingHistory, readingPositions] =
    await Promise.all([
      getAllCollections(),
      getAllSavedVerses(),
      getAllAnnotations(),
      getAllJournalEntries(),
      getAllReadingHistory(500),
      getAllReadingPositions(),
    ]);

  const preferences: Record<string, string> = {};
  if (typeof window !== 'undefined' && window.localStorage) {
    const prefKeys = [
      'dharma-theme',
      'dharma-theme-chosen',
      'dharma_reader_layers',
      'dharma_reader_fontsize',
      'dharma_haptics_enabled',
      'dharma.desk.pin',
    ];
    prefKeys.forEach((k) => {
      const v = window.localStorage.getItem(k);
      if (v) preferences[k] = v;
    });
  }

  return {
    version: 2,
    exportedAt: new Date().toISOString(),
    source: 'dharmagranth.dev',
    stats: {
      journalCount: journal.length,
      annotationCount: annotations.length,
      savedVerseCount: savedVerses.length,
      collectionCount: collections.length,
      historyCount: readingHistory.length,
    },
    collections,
    savedVerses,
    annotations,
    journal,
    readingHistory,
    readingPositions,
    preferences,
  };
}

export async function restoreFullStudyBackup(backup: DharmaStudyBackupV2): Promise<boolean> {
  if (!backup || backup.version !== 2 || (backup.source !== 'dharmagranth.in' && backup.source !== 'dharmagranth.dev')) {
    throw new Error('Invalid or incompatible Dharma Granth backup file');
  }

  const db = await getGranthDB();
  const tx = db.transaction([...STUDY_BACKUP_STORES], 'readwrite');

  const writeItems = (storeName: (typeof STUDY_BACKUP_STORES)[number], items: unknown) => {
    if (!Array.isArray(items)) return;
    const store = tx.objectStore(storeName);
    for (const item of items) {
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        store.put(item);
      }
    }
  };

  writeItems('study_collections', backup.collections);
  writeItems('saved_verses', backup.savedVerses);
  writeItems('personal_annotations', backup.annotations);
  writeItems('journal_entries', backup.journal);
  writeItems('reading_history', backup.readingHistory);
  writeItems('reading_positions', backup.readingPositions);

  await awaitTx(tx, 'Failed to restore study backup');

  // Restore preferences into localStorage
  if (backup.preferences && typeof window !== 'undefined' && window.localStorage) {
    Object.entries(backup.preferences).forEach(([k, v]) => {
      try {
        window.localStorage.setItem(k, String(v));
      } catch {
        // Ignore localStorage quota or security errors so a valid IndexedDB restore succeeds
      }
    });
  }

  notifyChange('all', 'save');
  return true;
}

export async function clearAllPersonalStudyData(): Promise<void> {
  const db = await getGranthDB();
  const tx = db.transaction([...STUDY_BACKUP_STORES], 'readwrite');
  for (const s of STUDY_BACKUP_STORES) {
    tx.objectStore(s).clear();
  }
  await awaitTx(tx, 'Failed to clear personal study data');

  notifyChange('all', 'wipe');
}
