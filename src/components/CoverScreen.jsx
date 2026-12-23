import React from 'react';

export default function CoverScreen({ onStart }) {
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
        </div>
        <button className="cta-btn" type="button" onClick={onStart}>
          Mulai bertugas
        </button>
      </div>
    </section>
  );
}
