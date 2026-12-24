import React, { useEffect } from 'react';

export default function DialogueChoices({ choices, onChoose }) {
  useEffect(() => {
    const onKey = (e) => {
      const idx = ['1', '2', '3'].indexOf(e.key);
      if (idx !== -1 && choices[idx]) {
        e.preventDefault();
        onChoose(choices[idx]);
      }
      const alphaIdx = ['a', 'b', 'c'].indexOf(e.key.toLowerCase());
      if (alphaIdx !== -1 && choices[alphaIdx]) {
        e.preventDefault();
        onChoose(choices[alphaIdx]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choices, onChoose]);

  return (
    <div className="dlg-choices">
      <div className="dlg-choices-title">Pilih respons:</div>
      {choices.map((ch, idx) => (
        <button
          key={ch.key}
          type="button"
          className="dlg-choice-btn"
          style={{ animationDelay: `${idx * 0.06}s` }}
          onClick={() => onChoose(ch)}
        >
          <span className="dlg-choice-num">{idx + 1}</span>
          <span className="dlg-choice-label">{ch.label}</span>
        </button>
      ))}
    </div>
  );
}
