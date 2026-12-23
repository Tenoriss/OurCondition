import { CURRENT_SAVE_VERSION } from './SaveSchema.js';
import { validateSaveData } from './SaveValidator.js';

export function buildExportPayload(saveData) {
  const check = validateSaveData(saveData);
  if (!check.ok) {
    return { ok: false, json: null, filename: null, error: check.error };
  }
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10);
  const payload = {
    ...saveData,
    exportedAt: now.toISOString()
  };
  return {
    ok: true,
    json: JSON.stringify(payload, null, 2),
    filename: `laporan-selesai-save-v${CURRENT_SAVE_VERSION}-${datePart}.json`,
    error: null
  };
}

export function downloadExportedSave(saveData) {
  const built = buildExportPayload(saveData);
  if (!built.ok) return { ok: false, filename: null, error: built.error };

  try {
    const blob = new Blob([built.json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = built.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    return { ok: true, filename: built.filename, error: null };
  } catch {
    return { ok: false, filename: null, error: 'Gagal mengunduh file save.' };
  }
}
