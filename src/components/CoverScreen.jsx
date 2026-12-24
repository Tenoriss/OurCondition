import React, { useEffect, useMemo, useState } from 'react';
import HiddenNotesModal from './HiddenNotesModal.jsx';
import SaveControlPanel from './SaveControlPanel.jsx';

const TOTAL_ENDINGS = 4;

export default function CoverScreen({
  onStart,
  onContinue,
  savedProgress,
  onVideoOpenChange,
  onSaveImported,
  onOpenEndings
}) {
  const [showNotes, setShowNotes] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTrailerPrompt, setShowTrailerPrompt] = useState(() => {
    try {
      return sessionStorage.getItem('ls_seen_trailer_prompt') !== '1';
    } catch {
      return true;
    }
  });
  const [showTrailerVideo, setShowTrailerVideo] = useState(false);

  useEffect(() => {
    onVideoOpenChange?.(showTrailerPrompt || showTrailerVideo);
    return () => onVideoOpenChange?.(false);
  }, [showTrailerPrompt, showTrailerVideo, onVideoOpenChange]);

  const dismissPrompt = () => {
    try { sessionStorage.setItem('ls_seen_trailer_prompt', '1'); } catch {}
    setShowTrailerPrompt(false);
  };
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

          <div
            style={{
              position: 'absolute',
              top: '45%',
              left: '50%',
              transform: 'translateX(-50%) rotate(-3deg)',
              fontSize: 'clamp(0.62rem, 1.3vw, 0.78rem)',
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: '#11131a',
              textShadow: '0 1px 2px rgba(255,255,255,0.9)',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              zIndex: 4
            }}
          >
            By TheMaestro@Atenn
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
          <p style={{ marginTop: '8px', fontSize: '0.9rem', lineHeight: 1.55, opacity: 0.92 }}>
            <strong>Sinopsis:</strong> Sebagai <em>Kiano</em>, staf baru di Kementerian Percepatan Segala
            Sesuatu, kamu diberi satu tugas mustahil: memastikan angka <strong>80.000</strong> terlihat
            rampung tepat waktu — dari peresmian <em>KOPDESAJA</em> hingga kebun sawit milik{' '}
            <em>BUMAG</em>. Setiap tanda tangan punya harga: apakah kamu mengejar laporan hijau, atau
            kenyataan di lapangan?
          </p>
          <span className="cover-note">
            Tokoh dan lembaga fiktif. Situasinya terinspirasi pemberitaan nyata. ·{' '}
            <button
              type="button"
              onClick={() => setShowPrivacy(true)}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'inherit',
                font: 'inherit',
                textDecoration: 'underline',
                cursor: 'pointer'
              }}
            >
              Kebijakan Privasi
            </button>
          </span>
          <SaveControlPanel onImported={onSaveImported} />
          {unlockedCount > 0 && (
            <div style={{ marginTop: '10px', display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div
                style={{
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
              <button
                type="button"
                onClick={onOpenEndings}
                style={{
                  padding: '6px 12px',
                  background: '#16a34a',
                  color: '#fff',
                  border: '2px solid #11131a',
                  borderRadius: '6px',
                  boxShadow: '3px 3px 0 #11131a',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
              >
                🏆 Lihat List Ending
              </button>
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

      {showPrivacy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kebijakan Privasi"
          onClick={(e) => e.target === e.currentTarget && setShowPrivacy(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(9, 13, 22, 0.82)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            style={{
              width: 'min(580px, 100%)',
              maxHeight: '85vh',
              overflowY: 'auto',
              background: '#fef9e7',
              color: '#11131a',
              border: '4px solid #11131a',
              borderRadius: '12px',
              boxShadow: '10px 10px 0 #11131a',
              padding: '24px'
            }}
          >
            <h2 style={{ margin: '0 0 8px 0', fontFamily: 'Bangers, sans-serif', fontSize: '1.9rem', letterSpacing: '0.04em' }}>
              Kebijakan Privasi — LAPORAN SELESAI*
            </h2>
            <p style={{ margin: '0 0 12px 0', fontSize: '0.82rem', opacity: 0.75 }}>
              Terakhir diperbarui: 24 Desember 2026
            </p>
            <p style={{ margin: '0 0 10px 0', fontSize: '0.92rem', lineHeight: 1.55 }}>
              Gim ini berjalan <strong>sepenuhnya secara lokal di browser Anda</strong> (<em>local-first</em>), tanpa akun wajib, tanpa login Google, dan tanpa database eksternal.
            </p>
            <p style={{ margin: '0 0 10px 0', fontSize: '0.92rem', lineHeight: 1.55 }}>
              <strong>1. Data Lokal:</strong> Progres adegan, skor meter, riwayat pilihan, dan daftar ending hanya disimpan di <code>localStorage</code> perangkat Anda.
            </p>
            <p style={{ margin: '0 0 10px 0', fontSize: '0.92rem', lineHeight: 1.55 }}>
              <strong>2. Ekspor & Impor Save:</strong> Anda dapat menyimpan atau memulihkan progres lewat file JSON kapan saja. Seluruh validasi berlangsung di browser Anda.
            </p>
            <p style={{ margin: '0 0 18px 0', fontSize: '0.92rem', lineHeight: 1.55 }}>
              <strong>3. Penghapusan & Kontak:</strong> Hapus data situs di pengaturan browser untuk menghapus semua save. Kontak: <a href="mailto:fstanlye@gmail.com">fstanlye@gmail.com</a>.
            </p>
            <button
              type="button"
              onClick={() => setShowPrivacy(false)}
              style={{
                fontFamily: 'Bangers, sans-serif',
                fontSize: '1.1rem',
                letterSpacing: '0.05em',
                padding: '8px 18px',
                background: '#facc15',
                color: '#11131a',
                border: '2.5px solid #11131a',
                borderRadius: '8px',
                boxShadow: '3px 3px 0 #11131a',
                cursor: 'pointer'
              }}
            >
              TUTUP
            </button>
          </div>
        </div>
      )}

      {showTrailerPrompt && !showTrailerVideo && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            background: 'rgba(9, 13, 22, 0.86)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            style={{
              width: 'min(480px, 100%)',
              background: '#fef9e7',
              border: '4px solid #11131a',
              borderRadius: '12px',
              boxShadow: '10px 10px 0 #11131a',
              padding: '28px 24px',
              textAlign: 'center',
              color: '#11131a'
            }}
          >
            <div
              style={{
                display: 'inline-block',
                background: '#dc2626',
                color: '#fef08a',
                fontWeight: 900,
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                padding: '4px 10px',
                borderRadius: '4px',
                marginBottom: '12px'
              }}
            >
              TRAILER VERSI 1
            </div>
            <h2
              style={{
                margin: '0 0 10px 0',
                fontFamily: 'Bangers, sans-serif',
                fontSize: '2.1rem',
                letterSpacing: '0.05em',
                lineHeight: 1.05
              }}
            >
              LAPORAN SELESAI*
            </h2>
            <p style={{ margin: '0 0 20px 0', fontSize: '0.96rem', fontWeight: 600, lineHeight: 1.5 }}>
              Sebelum mulai bertugas, mau lihat cuplikan aksinya dulu?
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={() => {
                  dismissPrompt();
                  setShowTrailerVideo(true);
                }}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1.25rem',
                  letterSpacing: '0.05em',
                  padding: '12px 20px',
                  background: '#facc15',
                  color: '#11131a',
                  border: '3px solid #11131a',
                  borderRadius: '8px',
                  boxShadow: '4px 4px 0 #11131a',
                  cursor: 'pointer'
                }}
              >
                🎬 nonton trailer yukk !!
              </button>
              <button
                type="button"
                onClick={dismissPrompt}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1.1rem',
                  letterSpacing: '0.04em',
                  padding: '10px 18px',
                  background: '#ffffff',
                  color: '#11131a',
                  border: '2.5px solid #11131a',
                  borderRadius: '8px',
                  boxShadow: '3px 3px 0 #11131a',
                  cursor: 'pointer'
                }}
              >
                Gak ah mau langsung main
              </button>
            </div>
          </div>
        </div>
      )}

      {showTrailerVideo && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#090d16',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            style={{
              width: 'min(840px, 100%)',
              background: '#0f172a',
              border: '4px solid #facc15',
              borderRadius: '12px',
              boxShadow: '10px 10px 0 #11131a',
              padding: '20px',
              textAlign: 'center'
            }}
          >
            <h3
              style={{
                margin: '0 0 12px 0',
                fontFamily: 'Bangers, sans-serif',
                fontSize: '1.8rem',
                letterSpacing: '0.06em',
                color: '#facc15'
              }}
            >
              🎬 TRAILER RESMI — LAPORAN SELESAI* (V1)
            </h3>
            <video
              src="/assets/trailer_v1.mp4"
              controls
              autoPlay
              playsInline
              style={{
                width: '100%',
                aspectRatio: '16 / 9',
                background: '#000',
                borderRadius: '8px',
                border: '3px solid #facc15'
              }}
            />
            <div style={{ marginTop: '14px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setShowTrailerVideo(false)}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1.15rem',
                  letterSpacing: '0.05em',
                  padding: '10px 22px',
                  background: '#facc15',
                  color: '#11131a',
                  border: '2.5px solid #11131a',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                LANJUT KE GAME →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
