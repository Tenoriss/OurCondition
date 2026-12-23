export const GAME_ID = 'LAPORAN_SELESAI';
export const CURRENT_SAVE_VERSION = 1;
export const MAX_SAVE_BYTES = 512 * 1024; // 512 KB hard cap

export const STORAGE_KEYS = {
  SAVE: 'ls_save_v1',
  BACKUP: 'ls_save_backup',
  LEGACY_PROGRESS: 'ls_saved_progress',
  LEGACY_ENDINGS: 'ls_unlocked_endings',
  ANNOUNCEMENT_DISMISSED: 'ls_announcement_dismissed'
};

export const VALID_ENDING_IDS = ['real', 'viral', 'paper', 'middle'];
export const MAX_SCENE_INDEX = 7;

export function createEmptySave(nowIso = new Date().toISOString()) {
  return {
    game: GAME_ID,
    saveVersion: CURRENT_SAVE_VERSION,
    createdAt: nowIso,
    updatedAt: nowIso,
    progress: {
      activeRun: null,
      unlockedEndings: []
    },
    settings: {
      muted: true
    }
  };
}
