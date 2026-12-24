import React, { useState } from 'react';
import CharacterPortrait from './CharacterPortrait.jsx';
import DialoguePanel from './DialoguePanel.jsx';

const PROLOGUE_LINES = [
  {
    who: 'kamu',
    name: 'Kiano',
    emotion: 'hai',
    text: 'Hai! Aku Kiano, staf baru di Kementerian Percepatan Segala Sesuatu.'
  },
  {
    who: 'kamu',
    name: 'Kiano',
    emotion: 'point',
    text: 'Tugasmu sederhana: pantau 3 meter — Laporan, Lapangan, dan Warga — sambil jalankan 8 adegan keputusan! Ingat, setiap pilihan menentukan ending.'
  },
  {
    who: 'kamu',
    name: 'Kiano',
    emotion: 'prolog_end',
    text: 'Katanya targetnya 80.000 koperasi, tapi stempelnya cuma satu... Ya sudah, ayo masuk kantor temui Pak Ilham.'
  }
];

export default function PrologueOverlay({ onDone }) {
  const [step, setStep] = useState(0);
  const line = PROLOGUE_LINES[step];

  const handleAdvance = () => {
    if (step < PROLOGUE_LINES.length - 1) {
      setStep((s) => s + 1);
    } else {
      onDone();
    }
  };

  return (
    <div className="dlg-root" role="dialog" aria-modal="true" aria-label="Prolog Kiano">
      <div className="dlg-backdrop-tint" />
      <CharacterPortrait
        key={`prolog-${line.emotion}`}
        who={line.who}
        emotion={line.emotion}
        side="right"
      />
      <div className="dlg-stage">
        <DialoguePanel
          speaker={line.name}
          role={line.who}
          text={line.text}
          canAdvance
          onAdvance={handleAdvance}
        />
      </div>
    </div>
  );
}
