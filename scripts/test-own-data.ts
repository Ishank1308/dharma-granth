import assert from 'node:assert/strict';
import { clearOwnData, CREDENTIAL_KEYS } from '@/lib/own-data';

class MemoryStorage implements Storage {
  private values = new Map<string, string>();
  get length() { return this.values.size; }
  clear() { this.values.clear(); }
  key(index: number) { return [...this.values.keys()][index] ?? null; }
  getItem(key: string) { return this.values.get(key) ?? null; }
  removeItem(key: string) { this.values.delete(key); }
  setItem(key: string, value: string) { this.values.set(key, String(value)); }
}

const storage = new MemoryStorage();
storage.setItem('dharma.japa.count', '12');
storage.setItem('dharmagranth_reflections', '["saved"]');
storage.setItem('dharmagranth:note:bhagavadgita:2:47', 'Act without clinging to results.');
storage.setItem('bookmarkedSections', '["gita-2"]');
storage.setItem('unrelated-site-key', 'leave me');

// "Delete my data" removes every key the site owns and nothing else.
assert.equal(clearOwnData(storage), 4);
assert.equal(storage.getItem('dharma.japa.count'), null);
assert.equal(storage.getItem('dharmagranth:note:bhagavadgita:2:47'), null);
assert.equal(storage.getItem('bookmarkedSections'), null);
assert.equal(storage.getItem('unrelated-site-key'), 'leave me');
assert.equal(clearOwnData(storage), 0);

// A leftover credential key counts as the site's own, so clearing removes it too.
assert.ok(CREDENTIAL_KEYS.includes('dharma_muse_spark_key'));
storage.setItem('dharma_muse_spark_key', 'sk-not-a-real-key');
assert.equal(clearOwnData(storage), 1);
assert.equal(storage.getItem('dharma_muse_spark_key'), null);

console.log('✓ Clearing the reader\'s own data removes the site\'s keys and leaves other keys alone.');
