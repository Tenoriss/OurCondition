import { STORAGE_KEYS } from './SaveSchema.js';
import { parseAndValidateSaveJson } from './SaveValidator.js';

export function createBackup(storage, reason = 'manual') {
  const current = storage.getItem(STORAGE_KEYS.SAVE);
  if (!current) return false;
  const payload = JSON.stringify({
    backedUpAt: new Date().toISOString(),
    reason,
    raw: current
  });
  return storage.setItem(STORAGE_KEYS.BACKUP, payload);
}

export function restoreFromBackup(storage) {
  const wrapped = storage.getItem(STORAGE_KEYS.BACKUP);
  if (!wrapped) return { ok: false, data: null, error: 'Tidak ada cadangan save tersedia.' };
  try {
    const parsed = JSON.parse(wrapped);
    const check = parseAndValidateSaveJson(parsed?.raw);
    if (!check.ok) return { ok: false, data: null, error: check.error };
    return { ok: true, data: check.data, error: null };
  } catch {
    return { ok: false, data: null, error: 'Cadangan save rusak.' };
  }
}
