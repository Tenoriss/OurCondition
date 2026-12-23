// Abstracted storage adapter so localStorage can later be swapped for IndexedDB.
export class LocalSaveStorage {
  isAvailable() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return false;
      const testKey = '__ls_storage_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  getItem(key) {
    try {
      if (!this.isAvailable()) return null;
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  setItem(key, value) {
    try {
      if (!this.isAvailable()) return false;
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  removeItem(key) {
    try {
      if (!this.isAvailable()) return false;
      window.localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  }
}

export const defaultStorage = new LocalSaveStorage();
