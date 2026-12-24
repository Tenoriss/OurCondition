import React, { useEffect } from 'react';

export default function NPCInteraction({ npcName, near, onTalk }) {
  useEffect(() => {
    if (!near) return;
    const onKey = (e) => {
      if (e.key.toLowerCase() === 'e') {
        e.preventDefault();
        onTalk();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [near, onTalk]);

  return (
    <div className={`npc-prompt ${near ? 'npc-prompt-near' : ''}`}>
      <div className="npc-prompt-meta">
        <span className="npc-prompt-key">{near ? 'E' : '!'}</span>
        <span className="npc-prompt-text">
          {near ? `Bicara dengan ${npcName}` : `Temui ${npcName}`}
        </span>
      </div>
      {near && (
        <button type="button" className="npc-prompt-btn" onClick={onTalk}>
          Tekan E / Bicara
        </button>
      )}
    </div>
  );
}
