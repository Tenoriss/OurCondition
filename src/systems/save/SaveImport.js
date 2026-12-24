import { parseAndValidateSaveJson } from './SaveValidator.js';
import { migrateSave } from './SaveMigration.js';
import { CURRENT_SAVE_VERSION } from './SaveSchema.js';

export function prepareImportedSave(rawJsonText) {
  const validated = parseAndValidateSaveJson(rawJsonText);
  if (!validated.ok) {
    return { ok: false, data: null, error: validated.error };
  }
  const migrated = migrateSave(validated.data, CURRENT_SAVE_VERSION);
  if (!migrated.ok) {
    return { ok: false, data: null, error: migrated.error };
  }
  return { ok: true, data: migrated.data, error: null };
}
