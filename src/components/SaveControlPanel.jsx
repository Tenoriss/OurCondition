import React, { useRef, useState } from 'react';
import { saveManager } from '../systems/save/SaveManager.js';
import { parseAndValidateSaveJson } from '../systems/save/SaveValidator.js';

export default function SaveControlPanel({ onImported }) {
  const fileRef = useRef(null);
  const [status, setStatus] = useState(null); // { ok: boolean, msg: string }
  const [pendingRaw, setPendingRaw] = useState(null);

  const handleExport = () => {
    const res = saveManager.exportSave();
    if (res.ok) {
      setStatus({ ok: true, msg: `Save berhasil diekspor: ${res.filename}` });
    } else {
      setStatus({ ok: false, msg: res.error || 'Gagal mengekspor save.' });
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.json')) {
      setStatus({ ok: false, msg: 'Hanya file .json yang diizinkan.' });
      return;
    }
    try {
      const text = await file.text();
      const check = parseAndValidateSaveJson(text);
      if (!check.ok) {
        setStatus({ ok: false, msg: check.error });
        return;
      }
      setPendingRaw(text);
    } catch {
      setStatus({ ok: false, msg: 'Gagal membaca file save.' });
    }
  };

  const confirmImport = () => {
    if (!pendingRaw) return;
    const res = saveManager.importSave(pendingRaw);
    setPendingRaw(null);
    if (res.ok) {
      setStatus({ ok: true, msg: 'Save berhasil diimpor! Progres sebelumnya dicadangkan.' });
      onImported?.(res.data);
    } else {
      setStatus({ ok: false, msg: res.error });
    }
  };

  return (
    <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
        <button
          type="button"
          onClick={handleExport}
          style={{
            padding: '5px 10px',
            background: '#ffffff',
            color: '#11131a',
            border: '2px solid #11131a',
            borderRadius: '6px',
            boxShadow: '2px 2px 0 #11131a',
            fontWeight: 800,
            fontSize: '0.78rem',
            cursor: 'pointer'
          }}
        >
          💾 Export Save (JSON)
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          style={{
            padding: '5px 10px',
            background: '#e0f2fe',
            color: '#0c4a6e',
            border: '2px solid #11131a',
            borderRadius: '6px',
            boxShadow: '2px 2px 0 #11131a',
            fontWeight: 800,
            fontSize: '0.78rem',
            cursor: 'pointer'
          }}
        >
          📂 Import Save
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          aria-label="Pilih file save JSON"
        />
      </div>

      {pendingRaw && (
        <div
          role="alertdialog"
          aria-label="Konfirmasi Import Save"
          style={{
            padding: '8px 10px',
            background: '#fef3c7',
            border: '2px solid #11131a',
            borderRadius: '6px',
            fontSize: '0.78rem',
            fontWeight: 700,
            color: '#11131a',
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            flexWrap: 'wrap'
          }}
        >
          <span>Ganti progres saat ini? (Data lama akan dicadangkan otomatis.)</span>
          <button
            type="button"
            onClick={confirmImport}
            style={{
              padding: '3px 9px',
              background: '#16a34a',
              color: '#fff',
              border: '1.5px solid #11131a',
              borderRadius: '4px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            Ya, Import
          </button>
          <button
            type="button"
            onClick={() => setPendingRaw(null)}
            style={{
              padding: '3px 9px',
              background: '#fff',
              color: '#11131a',
              border: '1.5px solid #11131a',
              borderRadius: '4px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            Batal
          </button>
        </div>
      )}

      {status && (
        <div
          style={{
            fontSize: '0.76rem',
            fontWeight: 700,
            color: status.ok ? '#166534' : '#991b1b'
          }}
        >
          {status.ok ? '✅ ' : '⚠️ '}
          {status.msg}
        </div>
      )}
    </div>
  );
}
