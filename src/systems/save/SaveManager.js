import {
  STORAGE_KEYS,
  VALID_ENDING_IDS,
  createEmptySave
} from './SaveSchema.js';
import { defaultStorage } from './SaveStorage.js';
import { parseAndValidateSaveJson } from './SaveValidator.js';
import { createBackup, restoreFromBackup } from './SaveBackup.js';
import { migrateSave } from './SaveMigration.js';
import { downloadExportedSave } from './SaveExport.js';
import { prepareImportedSave } from './SaveImport.js';

export class SaveManager {
  constructor(storage = defaultStorage) {
    this.storage = storage;
  }

  _syncLegacyKeys(save) {
    // Keep legacy keys mirrored for backward compatibility with existing UI readers.
    if (save.progress.activeRun) {
      this.storage.setItem(STORAGE_KEYS.LEGACY_PROGRESS, JSON.stringify(save.progress.activeRun));
    } else {
      this.storage.removeItem(STORAGE_KEYS.LEGACY_PROGRESS);
    }
    this.storage.setItem(
      STORAGE_KEYS.LEGACY_ENDINGS,
      JSON.stringify(save.progress.unlockedEndings)
    );
  }

  _buildFromLegacy() {
    const base = createEmptySave();
    let foundLegacy = false;

    const rawEndings = this.storage.getItem(STORAGE_KEYS.LEGACY_ENDINGS);
    if (rawEndings) {
      try {
        const arr = JSON.parse(rawEndings);
        if (Array.isArray(arr)) {
          base.progress.unlockedEndings = Array.from(
            new Set(arr.filter((id) => VALID_ENDING_IDS.includes(id)))
          );
          foundLegacy = true;
        }
      } catch {
        // ignore corrupted legacy endings
      }
    }

    const rawRun = this.storage.getItem(STORAGE_KEYS.LEGACY_PROGRESS);
    if (rawRun) {
      try {
        const p = JSON.parse(rawRun);
        if (p && typeof p.idx === 'number' && p.idx >= 0 && p.idx <= 7) {
          base.progress.activeRun = {
            idx: p.idx,
            laporan: p.laporan ?? 0,
            lapangan: p.lapangan ?? 60,
            warga: p.warga ?? 60,
            history: Array.isArray(p.history) ? p.history : []
          };
          foundLegacy = true;
        }
      } catch {
        // ignore corrupted legacy run
      }
    }

    return foundLegacy ? base : null;
  }

  load() {
    const raw = this.storage.getItem(STORAGE_KEYS.SAVE);
    if (raw) {
      const checked = parseAndValidateSaveJson(raw);
      if (checked.ok) {
        const mig = migrateSave(checked.data);
        if (mig.ok) {
          if (mig.migrated) {
            createBackup(this.storage, 'pre-migration');
            this.persist(mig.data);
          }
          return mig.data;
        }
      }
      // Attempt recovery from backup if primary save is corrupted
      const recovered = restoreFromBackup(this.storage);
      if (recovered.ok) {
        this.persist(recovered.data);
        return recovered.data;
      }
    }

    const legacy = this._buildFromLegacy();
    if (legacy) {
      this.persist(legacy);
      return legacy;
    }

    return createEmptySave();
  }

  persist(save) {
    const next = {
      ...save,
      updatedAt: new Date().toISOString()
    };
    this.storage.setItem(STORAGE_KEYS.SAVE, JSON.stringify(next));
    this._syncLegacyKeys(next);
    return next;
  }

  getActiveRun() {
    return this.load().progress.activeRun;
  }

  saveActiveRun(runData) {
    const current = this.load();
    current.progress.activeRun = {
      idx: runData.idx,
      laporan: runData.laporan,
      lapangan: runData.lapangan,
      warga: runData.warga,
      history: Array.isArray(runData.history) ? runData.history : []
    };
    return this.persist(current);
  }

  clearActiveRun() {
    const current = this.load();
    createBackup(this.storage, 'pre-clear-run');
    current.progress.activeRun = null;
    return this.persist(current);
  }

  getUnlockedEndings() {
    return this.load().progress.unlockedEndings;
  }

  unlockEnding(endingId) {
    if (!VALID_ENDING_IDS.includes(endingId)) return this.load();
    const current = this.load();
    if (!current.progress.unlockedEndings.includes(endingId)) {
      current.progress.unlockedEndings = [...current.progress.unlockedEndings, endingId];
      return this.persist(current);
    }
    return current;
  }

  exportSave() {
    return downloadExportedSave(this.load());
  }

  importSave(rawJsonText) {
    const prepared = prepareImportedSave(rawJsonText);
    if (!prepared.ok) {
      return { ok: false, data: null, error: prepared.error };
    }
    createBackup(this.storage, 'pre-import');
    const saved = this.persist(prepared.data);
    return { ok: true, data: saved, error: null };
  }
}

export const saveManager = new SaveManager();
