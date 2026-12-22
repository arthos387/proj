import type { StorageAdapter } from './storageAdapter';
import { WorkspaceSchema } from './schema';

const KEY = 'story-checker:workspace';

export const localStorageAdapter: StorageAdapter = {
  load() {
    const text = localStorage.getItem(KEY);
    if (text === null) return null;
    try {
      const parsed = WorkspaceSchema.safeParse(JSON.parse(text));
      return parsed.success ? parsed.data : null;
    } catch {
      return null;
    }
  },

  save(workspace) {
    localStorage.setItem(KEY, JSON.stringify(workspace));
  },
};