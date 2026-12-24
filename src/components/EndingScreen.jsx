import React, { useEffect, useState } from 'react';
import { FACTS } from '../data/scenes.js';
import HiddenNotesModal from './HiddenNotesModal.jsx';

const ALL_ENDINGS = [
  {
    id: 'real',
    title: 'Lambat, Tapi Nyata',
    stamp: 'DITERIMA WARGA',
    image: '/assets/endings/real.png',
    hint: 'Jaga Lapangan ≥ 75 dan Warga ≥ 75.'
  },
  {
    id: 'viral',
    title: 'Viral, Lalu Dicopot',
    stamp: 'DIGANTI',
    image: '/assets/endings/viral.png',
    hint: 'Biarkan Lapangan ≤ 30 dan Warga ≤ 30.'
  },
  {
    id: 'paper',
    title: 'Laporan Hijau, Lapangan Sunyi',
    stamp: 'TARGET TERCAPAI*',
    image: '/assets/endings/paper.png',
    hint: 'Jaga Lapangan ≤ 30 dengan Warga > 30.'
  },
  {
    id: 'middle',
    title: 'Jalan Tengah yang Goyah',
    stamp: 'PERLU EVALUASI',
    image: '/assets/endings/middle.png',
    hint: 'Ambil pilihan kompromi di antara ekstrem.'
  }
];

const STORAGE_KEY = 'ls_unlocked_endings';

function loadUnlocked() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function EndingScreen({ laporan, lapangan, warga, history, onRestart, onHome }) {
  let id, title, stamp, image, dialog;
  if (lapangan >= 75 && warga >= 75) {
    id = 'real';
    title = 'Lambat, Tapi Nyata';
    stamp = 'DITERIMA WARGA';
    image = '/assets/endings/real.png';
    dialog = [
      { who: 'sari', name: 'Bu Sari', text: 'Koperasinya buka tiap hari, Mas.' },
      { who: 'kamu', name: 'Kiano', text: 'Pelan, tapi nyata.' }
    ];
  } else if (lapangan <= 30 && warga <= 30) {
    id = 'viral';
    title = 'Viral, Lalu Dicopot';
    stamp = 'DIGANTI';
    image = '/assets/endings/viral.png';
    dialog = [
      { who: 'bos', name: 'Pak Ilham', text: 'Itu kerjaan oknum.' },
      { who: 'kamu', name: 'Kiano', text: 'Oknumnya... saya?' }
    ];
  } else if (lapangan <= 30) {
    id = 'paper';
    title = 'Laporan Hijau, Lapangan Sunyi';
    stamp = 'TARGET TERCAPAI*';
    image = '/assets/endings/paper.png';
    dialog = [
      { who: 'bos', name: 'Pak Ilham', text: 'Target tercapai! Ada bintang kecil di pojok.' },
      { who: 'kamu', name: 'Kiano', text: 'Bintang itu artinya: di atas kertas.' }
    ];
  } else {
    id = 'middle';
    title = 'Jalan Tengah yang Goyah';
    stamp = 'PERLU EVALUASI';
    image = '/assets/endings/middle.png';
    dialog = [
      { who: 'bos', name: 'Pak Ilham', text: 'Sebagian jalan, sebagian... belum.' },
      { who: 'kamu', name: 'Kiano', text: 'Yang mana yang jalan, Pak?' }
    ];
  }

  const [unlocked, setUnlocked] = useState(() => {
    const prev = loadUnlocked();
    return prev.includes(id) ? prev : [...prev, id];
  });
  const [showCredits, setShowCredits] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [selectedEndingId, setSelectedEndingId] = useState(null);
  const [lockedMsg, setLockedMsg] = useState('');

  useEffect(() => {
    const prev = loadUnlocked();
    const next = prev.includes(id) ? prev : [...prev, id];
    setUnlocked(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }, [id]);

  const gap = laporan - lapangan;
  const solvedList = ALL_ENDINGS.filter((e) => unlocked.includes(e.id));
  const lockedList = ALL_ENDINGS.filter((e) => !unlocked.includes(e.id));
  const activeId = selectedEndingId || id;
  const activeEndingMeta = ALL_ENDINGS.find((e) => e.id === activeId) || { id, title, stamp, image };
  const displayTitle = activeEndingMeta.title;
  const displayStamp = activeEndingMeta.stamp;
  const displayImage = activeEndingMeta.image;
  const displayRecapMap = {
    real: 'Kamu memilih jalur pelan tapi jujur: koperasi tumbuh dari warga, aturan diselesaikan lebih dulu, dan kebun diperiksa sesuai fakta.',
    viral: 'Keputusan yang terlalu mengejar tampilan membuat persoalan meledak ke publik. Akhirnya proyek menjadi berita besar dan pejabat pun diganti.',
    paper: 'Grafik di ruang rapat terlihat hijau dan sempurna, tetapi di lapangan pintu koperasi masih sunyi dan warga belum merasakan manfaatnya.',
    middle: 'Sebagian langkah berhasil dijaga, sebagian lainnya masih tertunda di tengah tarik-menarik antara target cepat dan kenyataan lapangan.'
  };
  const displayRecap = displayRecapMap[activeId] || displayRecapMap.middle;

  return (
    <section>
      <div className="comic-panel">
        <div className="scene-stage" style={{ position: 'relative', overflow: 'hidden', background: '#11131a' }}>
          <img
            src={displayImage}
            alt={displayTitle}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div className="halftone-overlay" />
          <div className="caption-box">
            <span className="caption-act">AKHIR LAPORAN</span>
            <span className="caption-title">{displayTitle}</span>
          </div>
        </div>
        <div className="dialog-area">
          {dialog.map((line, i) => (
            <div key={i} className={`bubble-row ${line.who === 'kamu' ? 'right' : 'left'}`}>
              <div className={`bubble ${line.who}`} style={{ animationDelay: `${i * 0.14}s` }}>
                <span className="speaker">{line.name}</span>
                <span className="bubble-text">{line.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ending-card">
        <div className="ending-head">
          <h2 className="ending-title">{displayTitle}</h2>
          <span className="ending-stamp">{displayStamp}</span>
        </div>

        <div className="ending-scores">
          <div className="score-tile"><div className="lbl">Laporan</div><div className="num">{laporan}</div></div>
          <div className="score-tile"><div className="lbl">Lapangan</div><div className="num">{lapangan}</div></div>
          <div className="score-tile"><div className="lbl">Warga</div><div className="num">{warga}</div></div>
          <div className="score-tile">
            <div className="lbl">Jarak Laporan → Lapangan</div>
            <div className="num">{gap > 0 ? `+${gap}` : gap}</div>
          </div>
        </div>

        {/* Ending Collection Tracker: Sudah Terpecahkan & Belum Terpecahkan */}
        <div style={{ margin: '18px 0', padding: '14px', border: '3px solid #11131a', borderRadius: '10px', background: '#f8fafc' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h3 style={{ margin: 0, fontFamily: 'Bangers, sans-serif', fontSize: '1.35rem', letterSpacing: '0.04em' }}>
              Daftar Ending ({solvedList.length} / {ALL_ENDINGS.length} Terpecahkan)
            </h3>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, padding: '3px 8px', background: '#fef08a', border: '2px solid #11131a', borderRadius: '6px' }}>
              KOLEKSI
            </span>
          </div>

          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#15803d', marginBottom: '6px' }}>
              ✅ Sudah Terpecahkan ({solvedList.length})
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
              {solvedList.map((e) => {
                const isSelected = (selectedEndingId || id) === e.id;
                return (
                  <button
                    type="button"
                    key={e.id}
                    onClick={() => {
                      setSelectedEndingId(e.id);
                      setLockedMsg('');
                    }}
                    style={{
                      textAlign: 'left',
                      padding: 0,
                      border: isSelected ? '3px solid #16a34a' : '2px solid #11131a',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      background: '#ffffff',
                      cursor: 'pointer'
                    }}
                  >
                    <img src={e.image} alt={e.title} style={{ width: '100%', height: '84px', objectFit: 'cover', display: 'block' }} />
                    <div style={{ padding: '6px 8px' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.84rem', color: '#11131a' }}>{e.title}</div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#15803d' }}>
                        {isSelected ? '★ DIPILIH' : e.id === id ? '★ BARU DIDAPAT' : e.stamp}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {lockedList.length > 0 && (
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#64748b', marginBottom: '6px' }}>
                🔒 Belum Terpecahkan ({lockedList.length})
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
                {lockedList.map((e) => (
                  <button
                    type="button"
                    key={e.id}
                    onClick={() => setLockedMsg('Selesaikan dulu yok untuk melihat rekap keputusan!')}
                    style={{
                      textAlign: 'left',
                      border: '2px dashed #64748b',
                      borderRadius: '8px',
                      padding: '10px',
                      background: '#e2e8f0',
                      color: '#334155',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>??? Ending Rahasia</div>
                    <div style={{ fontSize: '0.74rem', marginTop: '4px' }}>Petunjuk: {e.hint}</div>
                  </button>
                ))}
              </div>
              {lockedMsg && (
                <div
                  role="alert"
                  style={{
                    marginTop: '10px',
                    padding: '8px 12px',
                    background: '#fef08a',
                    color: '#11131a',
                    border: '2px solid #11131a',
                    borderRadius: '6px',
                    fontWeight: 800,
                    fontSize: '0.84rem'
                  }}
                >
                  🔒 {lockedMsg}
                </div>
              )}
            </div>
          )}
        </div>

        <h3 style={{ margin: '0 0 8px 0', fontFamily: 'Bangers, sans-serif', fontSize: '1.35rem', letterSpacing: '0.04em', color: '#facc15' }}>
          Rekap Keputusan — {displayTitle}
        </h3>
        <p style={{ margin: '0 0 12px 0', fontSize: '0.94rem', lineHeight: 1.55, color: '#f8fafc', fontWeight: 600 }}>
          {displayRecap}
        </p>
        <ul className="recap-list">
          {history.map((h, i) => (
            <li key={i} className="recap-item">
              <strong>{h.scene} — {h.choice}</strong>
              <span>{h.result}</span>
            </li>
          ))}
        </ul>

        <div className="closing-box" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <img
            src="/assets/portraits/kamu/prolog_end.png"
            alt="Kiano"
            style={{ width: '110px', height: '110px', objectFit: 'contain', borderRadius: '10px', border: '3px solid #11131a', background: '#fef08a', flexShrink: 0 }}
          />
          <div style={{ flex: 1, minWidth: '240px' }}>
          <h3>Angka di laporan bukan hasil.</h3>
          <p>
            Koperasi yang sehat lahir dari anggotanya, bukan dari tenggat. Hutan yang disita seharusnya
            dipulihkan atau dikembalikan kepada yang berhak, bukan sekadar berpindah penguasa. Dua kebijakan
            ini sama-sama dikejar dengan angka raksasa, dan sama-sama menunggu aturan, data, dan warga
            menyusul di belakang.
          </p>
          <p><strong>Yang seharusnya dilakukan:</strong></p>
          <ol>
            <li>ukur keberhasilan dari koperasi yang melayani anggota dan kebun yang statusnya jelas, bukan jumlah titik atau hektare;</li>
            <li>terbitkan dasar hukum, daftar lahan, peta, dan kontrak sebelum eksekusi;</li>
            <li>libatkan BPD, warga, petani, dan masyarakat adat sejak awal;</li>
            <li>jangan pertaruhkan Dana Desa sebagai jaminan utang, lakukan audit independen dan buka data;</li>
            <li>pisahkan urusan koperasi sipil dari pola komando dan seremoni.</li>
          </ol>
          <p>
            <strong>Untuk kita semua:</strong> tanyakan di desamu di mana koperasinya, siapa pengurusnya,
            apa yang sudah dijual, dan siapa yang mengelola kebun di dekatmu atas dasar apa.
          </p>

          <details className="facts">
            <summary>Fakta di balik game</summary>
            <ul>
              {FACTS.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', margin: '10px 0 0 0' }}>
              Catatan: nama kementerian, perusahaan, dan tokoh dalam cerita ini fiktif.
            </p>
          </details>
          </div>
        </div>

        <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={onRestart}
            style={{
              fontFamily: 'Bangers, sans-serif',
              fontSize: '1.5rem',
              letterSpacing: '0.06em',
              padding: '12px 38px',
              background: '#facc15',
              color: '#11131a',
              border: '3px solid #11131a',
              borderRadius: '8px',
              boxShadow: '5px 5px 0 #11131a',
              cursor: 'pointer',
              transition: 'transform 0.1s ease'
            }}
            onMouseDown={(e) => { e.currentTarget.style.transform = 'translate(3px, 3px)'; e.currentTarget.style.boxShadow = '2px 2px 0 #11131a'; }}
            onMouseUp={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '5px 5px 0 #11131a'; }}
          >
            MAIN LAGI
          </button>
        </div>

        <div
          style={{
            marginTop: '28px',
            padding: '22px',
            border: '3px solid #11131a',
            borderRadius: '10px',
            background: '#0f172a',
            color: '#e2e8f0',
            lineHeight: 1.65,
            fontSize: '0.92rem'
          }}
        >
          <h3 style={{ margin: '0 0 10px 0', fontFamily: 'Bangers, sans-serif', fontSize: '1.6rem', letterSpacing: '0.05em', color: '#facc15' }}>
            LAPORAN SELESAI. CERITA BELUM TENTU.
          </h3>
          <p style={{ margin: '0 0 10px 0' }}>
            <strong>Terima kasih sudah memainkan TENGGAT: 80.000 – Versi 1!</strong>
          </p>
          <p style={{ margin: '0 0 10px 0' }}>
            Kamu telah menyelesaikan perjalanan dalam dunia yang penuh target, tenggat, laporan, dan berbagai keputusan yang terkadang lebih rumit daripada kelihatannya.
          </p>
          <p style={{ margin: '0 0 16px 0' }}>
            Saya mengucapkan terima kasih telah meluangkan waktu untuk menjelajahi game ini sampai akhir.
          </p>

          <h4 style={{ margin: '14px 0 8px 0', color: '#facc15', letterSpacing: '0.04em' }}>CATATAN PENGEMBANG</h4>
          <p style={{ margin: '0 0 8px 0' }}>
            Game ini dibuat sendiri oleh <strong>solo developer</strong> sebagai karya fiksi untuk tujuan hiburan, kreativitas, dan penyampaian satire sosial.
          </p>
          <p style={{ margin: '0 0 8px 0' }}>
            Seluruh karakter, tokoh, nama, tempat, lembaga, dialog, kejadian, serta situasi yang ditampilkan merupakan bagian dari cerita fiktif dan tidak dimaksudkan untuk menggambarkan atau menuduh pihak tertentu secara langsung.
          </p>
          <p style={{ margin: '0 0 8px 0' }}>
            Apabila terdapat kemiripan dengan individu, lembaga, atau kejadian nyata, hal tersebut tidak dimaksudkan sebagai representasi faktual.
          </p>
          <p style={{ margin: '0 0 8px 0' }}>
            Game ini masih merupakan <strong>Versi 1 (First Edition)</strong> yang dikembangkan secara mandiri dan masih memiliki banyak ruang untuk pengembangan.
          </p>
          <p style={{ margin: '0 0 8px 0' }}>
            Saya menyadari mungkin masih terdapat kekurangan, kesalahan teknis, dialog yang kurang tepat, visual yang belum sempurna, atau pengalaman bermain yang belum sesuai harapan.
          </p>
          <p style={{ margin: '0 0 16px 0' }}>
            Untuk itu, saya memohon maaf dan berterima kasih atas pengertianmu.
          </p>

          <h4 style={{ margin: '14px 0 8px 0', color: '#facc15', letterSpacing: '0.04em' }}>BANTU SAYA BERKEMBANG</h4>
          <p style={{ margin: '0 0 8px 0' }}>
            Punya kritik, saran, ide cerita, atau menemukan bug selama bermain?
          </p>
          <p style={{ margin: '0 0 8px 0' }}>
            Saya sangat terbuka terhadap masukanmu.
          </p>
          <p style={{ margin: '0 0 14px 0' }}>
            Setiap feedback akan menjadi bahan evaluasi untuk menghadirkan pengalaman bermain yang lebih baik pada versi berikutnya.
          </p>

          <p style={{ margin: '10px 0 4px 0', fontWeight: 800, color: '#facc15' }}>VERSI 2 SEDANG DIPERSIAPKAN.</p>
          <p style={{ margin: '0 0 8px 0', fontStyle: 'italic' }}>Dan sepertinya... target berikutnya belum selesai dibuat.</p>
          <ul style={{ margin: '0 0 14px 18px', padding: 0, lineHeight: 1.7 }}>
            <li style={{ filter: 'blur(5px)', userSelect: 'none' }}><strong>Karakter baru:</strong> kehadiran teman-teman Kiano yang ikut mewarnai cerita.</li>
            <li style={{ filter: 'blur(5px)', userSelect: 'none' }}><strong>Masalah baru:</strong> isu dan dilema baru yang terjadi di &ldquo;suatu negara&rdquo;.</li>
            <li style={{ filter: 'blur(5px)', userSelect: 'none' }}><strong>Ganti peran (Multi-Role):</strong> pemain tidak harus menjadi Kiano — bisa bermain sebagai <strong>Pak Ilham, Bu Sari, Pak Kades,</strong> hingga <strong>Calon Manajer</strong>.</li>
            <li><strong>Usulan pemain:</strong> fitur dan cerita baru berdasarkan masukan langsung dari kalian!</li>
          </ul>
          <p style={{ margin: '0 0 14px 0', fontSize: '0.88rem', color: '#cbd5e1' }}>
            Kirim ide, kritik, atau saran ke email developer:{' '}
            <a href="mailto:fstanlye@gmail.com" style={{ color: '#facc15', fontWeight: 800, textDecoration: 'underline' }}>
              fstanlye@gmail.com
            </a>
          </p>
          <p style={{ margin: '0 0 4px 0', fontWeight: 700 }}>Terima kasih sudah bermain.</p>
          <p style={{ margin: '0 0 10px 0' }}>Sampai bertemu di tenggat berikutnya!</p>
          <p style={{ margin: 0, fontWeight: 800, color: '#facc15' }}>
            <strong>Selesaikan semua ending untuk melihat kejutan di akhir hehehe</strong>
          </p>
          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            {onHome && (
              <button
                onClick={onHome}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1rem',
                  letterSpacing: '0.05em',
                  padding: '6px 16px',
                  background: '#ffffff',
                  color: '#11131a',
                  border: '2px solid #11131a',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                🏠 KEMBALI KE HOME
              </button>
            )}
            {solvedList.length >= ALL_ENDINGS.length && (
              <button
                onClick={() => setShowCredits(true)}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1rem',
                  letterSpacing: '0.05em',
                  padding: '6px 16px',
                  background: '#facc15',
                  color: '#11131a',
                  border: '2px solid #11131a',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                LIHAT CREDITS
              </button>
            )}
            {solvedList.length >= ALL_ENDINGS.length && (
              <button
                onClick={() => setShowNotes(true)}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1rem',
                  letterSpacing: '0.05em',
                  padding: '6px 16px',
                  background: '#dc2626',
                  color: '#fef08a',
                  border: '2px solid #fef08a',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                🗂️ BUKA CATATAN TERSEMBUNYI
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Comic Halftone Full-Screen Credits Overlay (inspired by user reference) */}
      {showCredits && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#1f2125',
            backgroundImage: 'radial-gradient(#374151 2px, transparent 2px)',
            backgroundSize: '18px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            style={{
              width: 'min(920px, 100%)',
              backgroundColor: '#ffffff',
              backgroundImage: 'radial-gradient(#cbd5e1 2.2px, transparent 2.2px)',
              backgroundSize: '16px 16px',
              border: '6px solid #11131a',
              boxShadow: '12px 12px 0 #94a3b8, 16px 16px 0 #11131a',
              padding: '32px 28px',
              clipPath: 'polygon(1% 3%, 18% 0%, 42% 2%, 70% 0%, 98% 2%, 100% 30%, 98% 68%, 99% 97%, 76% 100%, 48% 98%, 16% 100%, 0% 94%, 2% 52%)',
              color: '#11131a'
            }}
          >
            <h2
              style={{
                margin: '0 0 24px 0',
                fontFamily: 'Bangers, sans-serif',
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                letterSpacing: '0.06em',
                color: '#11131a',
                textShadow: '4px 4px 0 #facc15'
              }}
            >
              LAPORAN SELESAI* <span style={{ fontSize: '0.45em', color: '#dc2626' }}>V1</span>
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
              <div>
                <div style={{ fontFamily: 'Bangers, sans-serif', fontSize: '1.6rem', color: '#11131a', letterSpacing: '0.04em' }}>
                  PRO<span style={{ color: '#b45309' }}>GRAMMERS</span>
                </div>
                <div style={{ fontWeight: 900, fontSize: '1.05rem', marginTop: '4px', lineHeight: 1.5 }}>
                  ATENNN<br />FREDSA<br />STANLYE
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'Bangers, sans-serif', fontSize: '1.6rem', color: '#11131a', letterSpacing: '0.04em' }}>
                  GAME <span style={{ color: '#b45309' }}>DESIGNERS</span>
                </div>
                <div style={{ fontWeight: 900, fontSize: '1.05rem', marginTop: '4px', lineHeight: 1.5 }}>
                  TENN<br />FREDSA<br />STANLYE
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'Bangers, sans-serif', fontSize: '1.6rem', color: '#11131a', letterSpacing: '0.04em' }}>
                  2D <span style={{ color: '#b45309' }}>ARTISTS</span>
                </div>
                <div style={{ fontWeight: 900, fontSize: '1.05rem', marginTop: '4px', lineHeight: 1.5 }}>
                  ATENNN<br />FREDSA
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'Bangers, sans-serif', fontSize: '1.6rem', color: '#11131a', letterSpacing: '0.04em' }}>
                  3D <span style={{ color: '#b45309' }}>ARTISTS</span>
                </div>
                <div style={{ fontWeight: 900, fontSize: '1.05rem', marginTop: '4px', lineHeight: 1.5 }}>
                  ATENNN<br />STANLYE
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'Bangers, sans-serif', fontSize: '1.6rem', color: '#11131a', letterSpacing: '0.04em' }}>
                  SOUND <span style={{ color: '#b45309' }}>&amp; MUSIC</span>
                </div>
                <div style={{ fontWeight: 900, fontSize: '1.05rem', marginTop: '4px', lineHeight: 1.5 }}>
                  TENN<br />FREDSA<br />STANLYE
                </div>
              </div>
            </div>

            <div style={{ marginTop: '28px', display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setShowCredits(false)}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1.2rem',
                  letterSpacing: '0.05em',
                  padding: '10px 26px',
                  background: '#e2e8f0',
                  color: '#11131a',
                  border: '3px solid #11131a',
                  borderRadius: '8px',
                  boxShadow: '4px 4px 0 #11131a',
                  cursor: 'pointer'
                }}
              >
                KEMBALI
              </button>
              <button
                onClick={onRestart}
                style={{
                  fontFamily: 'Bangers, sans-serif',
                  fontSize: '1.2rem',
                  letterSpacing: '0.05em',
                  padding: '10px 26px',
                  background: '#facc15',
                  color: '#11131a',
                  border: '3px solid #11131a',
                  borderRadius: '8px',
                  boxShadow: '4px 4px 0 #11131a',
                  cursor: 'pointer'
                }}
              >
                MAIN LAGI
              </button>
            </div>
          </div>
        </div>
      )}
      {showNotes && <HiddenNotesModal onClose={() => setShowNotes(false)} />}
    </section>
  );
}
