import React from 'react';
import CharacterPortrait from './CharacterPortrait.jsx';
import DialoguePanel from './DialoguePanel.jsx';

const TEASERS = [
  '',
  'Sekarang kita geser ke balai desa. Soal siapa yang jadi pengurus ternyata tidak sesederhana kelihatannya...',
  'Lanjut ke bank pelat merah. Modal cair memang enak, tapi apa yang harus kita pertaruhkan?',
  'Hari peresmian sudah dekat. Kamera sudah siap, tinggal lihat apa yang sebenarnya berdiri di sana.',
  'Kita masuk Babak 2: jutaan hektare lahan sitaan. Angkanya besar sekali, tapi berapa yang benar-benar jelas?',
  'Truk-truk sawit sudah lalu-lalang. Pertanyaannya sederhana: aturan mainnya sudah ada belum?',
  'Di tengah kebun, satu lahan bisa punya banyak papan. Warga mulai bertanya siapa sebenarnya pemiliknya.',
  'Adegan terakhir. Dua kebijakan raksasa akhirnya bertemu di satu tempat—koperasi dan sawit.'
];

export default function SceneIntroOverlay({ sceneIdx, prevEntry, onDone }) {
  const recap = prevEntry
    ? `Tadi kamu memilih "${prevEntry.choice}". `
    : '';
  const teaser = TEASERS[sceneIdx] || 'Babak berikutnya sudah menunggu. Ayo kita lanjutkan.';
  const emotion = sceneIdx >= 4 ? 'confused' : 'point';

  return (
    <div className="dlg-root" role="dialog" aria-modal="true" aria-label={`Pengantar Adegan ${sceneIdx + 1}`}>
      <div className="dlg-backdrop-tint" />
      <CharacterPortrait
        key={`intro-${sceneIdx}-${emotion}`}
        who="kamu"
        emotion={emotion}
        side="right"
      />
      <div className="dlg-stage">
        <DialoguePanel
          speaker="Kiano"
          role="kamu"
          text={`${recap}${teaser}`}
          canAdvance
          onAdvance={onDone}
        />
      </div>
    </div>
  );
}
