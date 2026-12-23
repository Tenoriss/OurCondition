import {
  GAME_ID,
  CURRENT_SAVE_VERSION,
  MAX_SAVE_BYTES,
  MAX_SCENE_INDEX,
  VALID_ENDING_IDS
} from './SaveSchema.js';

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isFiniteInt = (v) => typeof v === 'number' && Number.isInteger(v) && Number.isFinite(v);
const clampScore = (v) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(100, Math.round(v))) : null);

export function validateSaveData(data) {
  if (!isPlainObject(data)) {
    return { ok: false, error: 'Format file save tidak valid (harus objek JSON).' };
  }

  if (data.game !== GAME_ID) {
    return { ok: false, error: `Game identifier tidak cocok (diharapkan "${GAME_ID}").` };
  }

  if (!isFiniteInt(data.saveVersion) || data.saveVersion < 1) {
    return { ok: false, error: 'Versi save tidak valid.' };
  }

  if (data.saveVersion > CURRENT_SAVE_VERSION) {
    return {
      ok: false,
      error: `Versi save (${data.saveVersion}) lebih baru dari versi game ini (${CURRENT_SAVE_VERSION}).`
    };
  }

  if (typeof data.createdAt !== 'string' || typeof data.updatedAt !== 'string') {
    return { ok: false, error: 'Timestamp createdAt/updatedAt tidak valid.' };
  }

  if (!isPlainObject(data.progress)) {
    return { ok: false, error: 'Bagian progress tidak valid.' };
  }

  const { activeRun, unlockedEndings } = data.progress;

  if (!Array.isArray(unlockedEndings)) {
    return { ok: false, error: 'Daftar unlockedEndings harus berupa array.' };
  }

  for (const id of unlockedEndings) {
    if (typeof id !== 'string' || !VALID_ENDING_IDS.includes(id)) {
      return { ok: false, error: `ID ending tidak dikenal: "${String(id)}".` };
    }
  }

  if (activeRun !== null && activeRun !== undefined) {
    if (!isPlainObject(activeRun)) {
      return { ok: false, error: 'Data activeRun tidak valid.' };
    }
    if (!isFiniteInt(activeRun.idx) || activeRun.idx < 0 || activeRun.idx > MAX_SCENE_INDEX) {
      return { ok: false, error: 'Indeks adegan (idx) di luar batas (0–7).' };
    }
    if (
      clampScore(activeRun.laporan) === null ||
      clampScore(activeRun.lapangan) === null ||
      clampScore(activeRun.warga) === null
    ) {
      return { ok: false, error: 'Nilai meter Laporan/Lapangan/Warga tidak valid.' };
    }
    if (!Array.isArray(activeRun.history) || activeRun.history.length > 50) {
      return { ok: false, error: 'Riwayat pilihan (history) tidak valid.' };
    }
    for (const item of activeRun.history) {
      if (
        !isPlainObject(item) ||
        typeof item.scene !== 'string' ||
        typeof item.choice !== 'string' ||
        typeof item.result !== 'string'
      ) {
        return { ok: false, error: 'Struktur item history tidak valid.' };
      }
    }
  }

  if (data.settings !== undefined && !isPlainObject(data.settings)) {
    return { ok: false, error: 'Bagian settings tidak valid.' };
  }

  return { ok: true, error: null };
}

export function parseAndValidateSaveJson(rawText) {
  if (typeof rawText !== 'string') {
    return { ok: false, data: null, error: 'Isi file bukan teks JSON.' };
  }
  if (rawText.length > MAX_SAVE_BYTES) {
    return { ok: false, data: null, error: 'Ukuran file save melebihi batas aman (512 KB).' };
  }
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, data: null, error: 'File JSON rusak atau tidak dapat dibaca.' };
  }
  const res = validateSaveData(parsed);
  if (!res.ok) {
    return { ok: false, data: null, error: res.error };
  }
  return { ok: true, data: parsed, error: null };
}
