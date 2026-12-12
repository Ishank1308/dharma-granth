/** Keys that hold the reader's own data (progress, bookmarks, notes, settings). */
const EXTRA_KEYS = ['verse-bookmarks', 'bookmarkedSections', 'darkMode'];

/**
 * Keys that hold a credential, not study data. They are removed from the browser when found.
 * (`dharma_muse_spark_key` held the API key of the removed AI study helper.)
 */
export const CREDENTIAL_KEYS: readonly string[] = ['dharma_muse_spark_key'];

const isOwnKey = (key: string) =>
  key.startsWith('dharma.') ||
  key.startsWith('dharma_') ||
  key.startsWith('dharma-') ||
  key.startsWith('dharmagranth_') ||
  key.startsWith('dharmagranth:') ||
  EXTRA_KEYS.includes(key);

/** Removes every key this site stores in the browser. Returns how many were removed. */
export function clearOwnData(storage: Storage = window.localStorage): number {
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key && isOwnKey(key)) keys.push(key);
  }
  keys.forEach((key) => storage.removeItem(key));
  return keys.length;
}
