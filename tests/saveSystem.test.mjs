import test from 'node:test';
import assert from 'node:assert/strict';
import { GAME_ID, CURRENT_SAVE_VERSION, createEmptySave } from '../src/systems/save/SaveSchema.js';
import { validateSaveData, parseAndValidateSaveJson } from '../src/systems/save/SaveValidator.js';
import { buildExportPayload } from '../src/systems/save/SaveExport.js';
import { prepareImportedSave } from '../src/systems/save/SaveImport.js';
import { migrateSave, MIGRATIONS } from '../src/systems/save/SaveMigration.js';
import { SaveManager } from '../src/systems/save/SaveManager.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    isAvailable: () => true,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); return true; },
    removeItem: (k) => { map.delete(k); return true; }
  };
}

test('new player initialization creates valid v1 save', () => {
  const sm = new SaveManager(createMemoryStorage());
  const save = sm.load();
  assert.equal(save.game, GAME_ID);
  assert.equal(save.saveVersion, CURRENT_SAVE_VERSION);
  assert.equal(save.progress.activeRun, null);
  assert.deepEqual(save.progress.unlockedEndings, []);
});

test('save and load active run + unlock endings persists correctly', () => {
  const storage = createMemoryStorage();
  const sm = new SaveManager(storage);
  sm.saveActiveRun({ idx: 3, laporan: 70, lapangan: 50, warga: 65, history: [{ scene: 'S1', choice: 'A', result: 'OK' }] });
  sm.unlockEnding('real');
  sm.unlockEnding('viral');

  const sm2 = new SaveManager(storage);
  const run = sm2.getActiveRun();
  assert.equal(run.idx, 3);
  assert.equal(run.laporan, 70);
  assert.deepEqual(sm2.getUnlockedEndings(), ['real', 'viral']);
});

test('export produces valid JSON with proper filename', () => {
  const save = createEmptySave('2026-12-24T00:00:00.000Z');
  save.progress.unlockedEndings = ['real'];
  const exp = buildExportPayload(save);
  assert.equal(exp.ok, true);
  assert.match(exp.filename, /^laporan-selesai-save-v1-\d{4}-\d{2}-\d{2}\.json$/);
  const parsed = JSON.parse(exp.json);
  assert.equal(parsed.game, GAME_ID);
  assert.ok(parsed.exportedAt);
});

test('import rejects invalid JSON, wrong game ID, and unsupported future version', () => {
  assert.equal(prepareImportedSave('{broken json').ok, false);

  const wrongGame = createEmptySave();
  wrongGame.game = 'OTHER_GAME';
  assert.equal(prepareImportedSave(JSON.stringify(wrongGame)).ok, false);

  const future = createEmptySave();
  future.saveVersion = 99;
  assert.equal(prepareImportedSave(JSON.stringify(future)).ok, false);
});

test('import backs up existing save and preserves old save on failure', () => {
  const storage = createMemoryStorage();
  const sm = new SaveManager(storage);
  sm.unlockEnding('middle');

  const badRes = sm.importSave('{"game":"WRONG"}');
  assert.equal(badRes.ok, false);
  assert.deepEqual(sm.getUnlockedEndings(), ['middle']);

  const incoming = createEmptySave();
  incoming.progress.unlockedEndings = ['real', 'paper'];
  const goodRes = sm.importSave(JSON.stringify(incoming));
  assert.equal(goodRes.ok, true);
  assert.deepEqual(sm.getUnlockedEndings(), ['real', 'paper']);
  assert.ok(storage.getItem('ls_save_backup'));
});

test('migration registry handles deterministic V1 -> V2 test migration', () => {
  MIGRATIONS[1] = (v1) => ({ ...v1, saveVersion: 2, migratedFlag: true });
  try {
    const v1 = createEmptySave();
    const res = migrateSave(v1, 2);
    assert.equal(res.ok, true);
    assert.equal(res.migrated, true);
    assert.equal(res.data.saveVersion, 2);
    assert.equal(res.data.migratedFlag, true);
  } finally {
    delete MIGRATIONS[1];
  }
});

test('validator rejects oversized payloads', () => {
  const huge = ' '.repeat(600 * 1024);
  assert.equal(parseAndValidateSaveJson(huge).ok, false);
});

test('validator accepts valid save', () => {
  assert.equal(validateSaveData(createEmptySave()).ok, true);
});
