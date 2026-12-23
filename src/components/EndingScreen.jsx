import React from 'react';
import SceneCanvas from './SceneCanvas.jsx';
import { FACTS } from '../data/scenes.js';

export default function EndingScreen({ laporan, lapangan, warga, history, onRestart }) {
  let title, stamp, sceneKey, dialog;
  if (lapangan >= 75 && warga >= 75) {
    title = 'Lambat, Tapi Nyata';
    stamp = 'DITERIMA WARGA';
    sceneKey = 'coop_queue';
    dialog = [
      { who: 'sari', name: 'Bu Sari', text: 'Koperasinya buka tiap hari, Mas.' },
      { who: 'kamu', name: 'Kiano', text: 'Pelan, tapi nyata.' }
    ];
  } else if (lapangan <= 30 && warga <= 30) {
    title = 'Viral, Lalu Dicopot';
    stamp = 'DIGANTI';
    sceneKey = 'coop_graveyard';
    dialog = [
      { who: 'bos', name: 'Pak Ilham', text: 'Itu kerjaan oknum.' },
      { who: 'kamu', name: 'Kiano', text: 'Oknumnya... saya?' }
    ];
  } else if (lapangan <= 30) {
    title = 'Laporan Hijau, Lapangan Sunyi';
    stamp = 'TARGET TERCAPAI*';
    sceneKey = 'banner_backwards';
    dialog = [
      { who: 'bos', name: 'Pak Ilham', text: 'Target tercapai! Ada bintang kecil di pojok.' },
      { who: 'kamu', name: 'Kiano', text: 'Bintang itu artinya: di atas kertas.' }
    ];
  } else {
    title = 'Jalan Tengah yang Goyah';
    stamp = 'PERLU EVALUASI';
    sceneKey = 'sign_followup';
    dialog = [
      { who: 'bos', name: 'Pak Ilham', text: 'Sebagian jalan, sebagian... belum.' },
      { who: 'kamu', name: 'Kiano', text: 'Yang mana yang jalan, Pak?' }
    ];
  }

  const gap = laporan - lapangan;

  return (
    <section>
      <div className="comic-panel">
        <div className="scene-stage">
          <SceneCanvas sceneKey={sceneKey} />
          <div className="halftone-overlay" />
          <div className="caption-box">
            <span className="caption-act">AKHIR LAPORAN</span>
            <span className="caption-title">{title}</span>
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
          <h2 className="ending-title">{title}</h2>
          <span className="ending-stamp">{stamp}</span>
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

        <h3 style={{ margin: '0 0 8px 0', fontFamily: 'Bangers, sans-serif', fontSize: '1.35rem', letterSpacing: '0.04em' }}>
          Rekap Keputusan
        </h3>
        <ul className="recap-list">
          {history.map((h, i) => (
            <li key={i} className="recap-item">
              <strong>{h.scene} — {h.choice}</strong>
              <span>{h.result}</span>
            </li>
          ))}
        </ul>

        <div className="closing-box">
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
              Catatan: klaim yang belum terbukti tidak dijadikan fakta dalam game ini.
            </p>
          </details>

          <button className="cta-btn" type="button" onClick={onRestart}>
            Main lagi dengan keputusan lain
          </button>
        </div>
      </div>
    </section>
  );
}
