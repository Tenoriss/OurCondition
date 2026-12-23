import React, { useMemo, useState } from 'react';
import HiddenNotesModal from './HiddenNotesModal.jsx';

const TOTAL_ENDINGS = 4;

export default function CoverScreen({
  onStart,
  onContinue,
  savedProgress,
  user,
  authBusy,
  onGoogleLogin,
  onLogout,
  onOpenEndings
}) {
  const [showNotes, setShowNotes] = useState(false);
  const unlockedCount = useMemo(() => {
    try {
      const raw = localStorage.getItem('ls_unlocked_endings');
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.length : 0;
    } catch {
      return 0;
    }
  }, []);

  const remaining = Math.max(0, TOTAL_ENDINGS - unlockedCount);

  return (
    <section>
      <div className="comic-panel">
        <div className="cover-stage">
          <img
            src="/assets/cover.jpg?v=2"
            alt="LAPORAN SELESAI* — Panel Pembuka"
            className="cover-svg"
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            draggable={false}
          />
          <div className="halftone-overlay" />

          <div className="cover-bubble boss cb-1">
            <span className="spk">Pak Ilham</span>
            Selamat datang di tim percepatan!
          </div>
          <div className="cover-bubble kamu cb-2">
            <span className="spk">Kiano</span>
            Kita cuma punya satu stempel, Pak.
          </div>
          <div className="cover-bubble boss cb-3">
            <span className="spk">Pak Ilham</span>
            Cukup. Yang penting angkanya.
          </div>
        </div>
      </div>

      <div className="cover-meta">
        <div>
          <p>
            <strong>Dua kebijakan raksasa, satu meja, satu stempel.</strong> Ambil keputusan di 8 adegan
            untuk melihat bagaimana angka di <em>Laporan</em> beradu dengan kenyataan di <em>Lapangan</em>{' '}
            dan kepercayaan <em>Warga</em>.
          </p>
          <span className="cover-note">Tokoh dan lembaga fiktif. Situasinya terinspirasi pemberitaan nyata.</span>
          <div style={{ marginTop: '12px', display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            {!user ? (
              <button
                type="button"
                disabled={authBusy}
                onClick={onGoogleLogin}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  background: '#ffffff',
                  color: '#11131a',
                  border: '2px solid #11131a',
                  borderRadius: '6px',
                  boxShadow: '3px 3px 0 #11131a',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: authBusy ? 'wait' : 'pointer'
                }}
              >
                <span>G</span>
                <span>{authBusy ? 'Menghubungkan...' : 'Login dengan Google (Simpan Progres)'}</span>
              </button>
            ) : (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 10px',
                  background: '#e0f2fe',
                  color: '#0c4a6e',
                  border: '2px solid #11131a',
                  borderRadius: '6px',
                  boxShadow: '3px 3px 0 #11131a',
                  fontSize: '0.82rem',
                  fontWeight: 800
                }}
              >
                <span>✅ {user.user_metadata?.full_name || user.email}</span>
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={onLogout}
                  style={{
                    padding: '2px 8px',
                    background: '#fff',
                    color: '#11131a',
                    border: '1.5px solid #11131a',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Keluar
                </button>
              </div>
            )}
          </div>
          {unlockedCount > 0 && (
            <div
              style={{
                marginTop: '10px',
                display: 'inline-block',
                padding: '6px 12px',
                background: remaining > 0 ? '#fef08a' : '#dcfce7',
                color: '#11131a',
                border: '2px solid #11131a',
                borderRadius: '6px',
                boxShadow: '3px 3px 0 #11131a',
                fontWeight: 800,
                fontSize: '0.86rem'
              }}
            >
              {remaining > 0
                ? `🎯 Progres: ${unlockedCount} / ${TOTAL_ENDINGS} Ending Terpecahkan — Pecahkan ${remaining} sisa ending lagi!`
                : `🏆 Semua ${TOTAL_ENDINGS} / ${TOTAL_ENDINGS} Ending Terpecahkan!`}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          {savedProgress && (savedProgress.idx > 0 || (savedProgress.history?.length ?? 0) > 0) && (
            <button
              type="button"
              onClick={onContinue}
              style={{
                fontFamily: 'Bangers, sans-serif',
                fontSize: '1.15rem',
                letterSpacing: '0.05em',
                padding: '12px 20px',
                background: '#2563eb',
                color: '#fff',
                border: '3px solid #11131a',
                borderRadius: '8px',
                boxShadow: '4px 4px 0 #11131a',
                cursor: 'pointer'
              }}
            >
              ▶ Lanjutkan (Adegan {savedProgress.idx + 1} / 8)
            </button>
          )}
          <button className="cta-btn" type="button" onClick={onStart}>
            {unlockedCount > 0 && remaining > 0 ? 'Pecahkan sisa ending' : 'Mulai bertugas'}
          </button>
          {unlockedCount >= TOTAL_ENDINGS && (
            <>
              <button
                type="button"
                onClick={onOpenEndings}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1.15rem',
                  letterSpacing: '0.05em',
                  padding: '12px 20px',
                  background: '#16a34a',
                  color: '#fff',
                  border: '3px solid #11131a',
                  borderRadius: '8px',
                  boxShadow: '4px 4px 0 #11131a',
                  cursor: 'pointer'
                }}
              >
                🏆 List Ending
              </button>
              <button
                type="button"
                onClick={() => setShowNotes(true)}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1.15rem',
                  letterSpacing: '0.05em',
                  padding: '12px 20px',
                  background: '#dc2626',
                  color: '#fef08a',
                  border: '3px solid #11131a',
                  borderRadius: '8px',
                  boxShadow: '4px 4px 0 #11131a',
                  cursor: 'pointer'
                }}
              >
                🗂️ Catatan Tersembunyi
              </button>
            </>
          )}
        </div>
      </div>
      {showNotes && <HiddenNotesModal onClose={() => setShowNotes(false)} />}
    </section>
  );
}
