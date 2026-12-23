import { CURRENT_SAVE_VERSION } from './SaveSchema.js';

// Deterministic migration registry prepared for future versions (V1 -> V2, V2 -> V3, ...)
export const MIGRATIONS = {
  // Future example:
  // 1: (v1Save) => ({ ...v1Save, saveVersion: 2, ... })
};

export function migrateSave(saveData, targetVersion = CURRENT_SAVE_VERSION) {
  let current = structuredClone(saveData);
  const startVersion = current.saveVersion;

  if (typeof startVersion !== 'number' || startVersion > targetVersion) {
    return {
      ok: false,
      data: saveData,
      migrated: false,
      error: `Tidak dapat memigrasi save dari versi ${startVersion} ke versi ${targetVersion}.`
    };
  }

  try {
    while (current.saveVersion < targetVersion) {
      const fn = MIGRATIONS[current.saveVersion];
      if (typeof fn !== 'function') {
        return {
          ok: false,
          data: saveData,
          migrated: false,
          error: `Migrasi dari versi ${current.saveVersion} belum tersedia.`
        };
      }
      current = fn(current);
    }
    return {
      ok: true,
      data: current,
      migrated: current.saveVersion !== startVersion,
      error: null
    };
  } catch (err) {
    return {
      ok: false,
      data: saveData,
      migrated: false,
      error: `Migrasi gagal: ${err?.message || 'kesalahan tidak diketahui'}`
    };
  }
}
