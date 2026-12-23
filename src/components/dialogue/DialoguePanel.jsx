import React from 'react';

export default function DialoguePanel({ speaker, role, text, canAdvance, onAdvance }) {
  return (
    <div
      className="dlg-panel"
      onClick={() => canAdvance && onAdvance && onAdvance()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (canAdvance && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onAdvance && onAdvance();
        }
      }}
    >
      <div className="dlg-panel-bg" aria-hidden="true" />
      <div className={`dlg-name-tag dlg-role-${role}`}>
        <span>{speaker}</span>
      </div>
      <p className="dlg-text">{text}</p>
      {canAdvance && (
        <div className="dlg-next-indicator" aria-label="Lanjut">
          <span>LANJUT</span>
          <span className="dlg-chevron">▼</span>
        </div>
      )}
    </div>
  );
}
