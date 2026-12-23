import React, { useEffect, useState } from 'react';
import { PORTRAIT_CONFIG, getPortraitSrc } from '../../dialogue/portraitConfig.js';

/**
 * Displays developer-provided 2D full-body transparent PNG/WebP illustrations.
 * Preserves original aspect ratio and transparency.
 * Never generates or substitutes AI artwork.
 */
export default function CharacterPortrait({ who = 'bos', emotion = 'neutral', side = 'left' }) {
  const cfg = PORTRAIT_CONFIG[who] || PORTRAIT_CONFIG.bos;
  const src = getPortraitSrc(who, emotion);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    setMissing(false);
  }, [src]);

  return (
    <div
      className={`dlg-portrait dlg-portrait-${side} dlg-emo-${emotion}`}
      style={{
        transform: `translateY(${cfg.offsetY || 0}px) scale(${cfg.scale || 1})`
      }}
      aria-label={`Ilustrasi ${who} (${emotion})`}
    >
      {!missing ? (
        <img
          src={src}
          alt={`${who} - ${emotion}`}
          className="dlg-portrait-img"
          draggable={false}
          onError={() => setMissing(true)}
        />
      ) : (
        <div className="dlg-portrait-slot">
          <div className="dlg-slot-label">{who.toUpperCase()}</div>
          <div className="dlg-slot-emo">{emotion}</div>
          <div className="dlg-slot-path">{src}</div>
        </div>
      )}
    </div>
  );
}
