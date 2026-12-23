import React from 'react';
import CharacterPortrait from './CharacterPortrait.jsx';
import DialoguePanel from './DialoguePanel.jsx';
import DialogueChoices from './DialogueChoices.jsx';
import { getDialogueBackground } from '../../dialogue/backgroundConfig.js';

export default function DialogueUI({
  conversation,
  phase,
  lineIndex,
  selectedChoice,
  onAdvance,
  onChoose,
  onFinish,
  isLastScene
}) {
  const lines = phase === 'react' && selectedChoice ? selectedChoice.react : conversation.opening;
  const activeLine = lines[Math.min(lineIndex, lines.length - 1)] || lines[0];
  const isPlayerLine = activeLine && activeLine.who === 'kamu';

  const bgSrc = getDialogueBackground(
    conversation.index,
    phase === 'react' && selectedChoice ? selectedChoice.key : null
  );

  return (
    <div
      className={`dlg-root ${phase === 'choice' ? 'dlg-choice-mode' : ''}`}
      role="dialog"
      aria-modal="false"
      aria-label={`Dialog ${conversation.title}`}
    >
      {bgSrc && (
        <img src={bgSrc} alt="" className="dlg-bg-img" aria-hidden="true" draggable={false} />
      )}
      <div className="dlg-backdrop-tint" />

      {/* Expressive 2D Portrait */}
      {activeLine && (
        <CharacterPortrait
          key={`${activeLine.who}-${activeLine.emotion}-${phase}-${lineIndex}`}
          who={activeLine.who}
          emotion={activeLine.emotion}
          side={isPlayerLine ? 'right' : 'left'}
        />
      )}

      <div className="dlg-stage">
        {phase === 'opening' || phase === 'react' ? (
          <DialoguePanel
            speaker={activeLine.name}
            role={activeLine.who}
            text={activeLine.text}
            canAdvance
            onAdvance={() => onAdvance(conversation)}
          />
        ) : null}

        {phase === 'choice' && (
          <>
            <DialoguePanel
              speaker={conversation.opening[conversation.opening.length - 1].name}
              role={conversation.opening[conversation.opening.length - 1].who}
              text={conversation.opening[conversation.opening.length - 1].text}
              canAdvance={false}
            />
            <DialogueChoices choices={conversation.choices} onChoose={onChoose} />
          </>
        )}

        {phase === 'outcome' && selectedChoice && (
          <div className="dlg-outcome-card">
            <p className="dlg-outcome-text">{selectedChoice.result}</p>
            <div className="delta-row">
              {[['Laporan', selectedChoice.delta[0]], ['Lapangan', selectedChoice.delta[1]], ['Warga', selectedChoice.delta[2]]].map(
                ([name, d]) => {
                  const cls = d > 0 ? 'pos' : d < 0 ? 'neg' : 'neu';
                  return (
                    <span key={name} className={`delta-chip ${cls}`}>
                      {name} {d > 0 ? `+${d}` : d}
                    </span>
                  );
                }
              )}
            </div>
            <button type="button" className="cta-btn" onClick={onFinish}>
              {isLastScene ? 'Lihat hasil akhir' : 'Adegan berikutnya'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
