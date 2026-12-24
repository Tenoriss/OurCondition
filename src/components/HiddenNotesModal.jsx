import React, { useState } from 'react';
import { HIDDEN_NOTES, SECRET_TEASER } from '../data/hiddenNotes.js';

export default function HiddenNotesModal({ onClose }) {
  const [selectedId, setSelectedId] = useState(HIDDEN_NOTES[0].id);
  const [showTeaser, setShowTeaser] = useState(false);

  const active = HIDDEN_NOTES.find((n) => n.id === selectedId) || HIDDEN_NOTES[0];

  if (showTeaser) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10000,
          backgroundColor: '#090d16',
          backgroundImage: 'radial-gradient(#1e293b 1.8px, transparent 1.8px)',
          backgroundSize: '20px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}
      >
        <div
          style={{
            width: 'min(780px, 100%)',
            padding: '28px 28px',
            border: '4px solid #facc15',
            borderRadius: '10px',
            background: '#0f172a',
            boxShadow: '10px 10px 0 #11131a',
            color: '#f8fafc',
            textAlign: 'center',
            maxHeight: '92vh',
            overflowY: 'auto'
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '4px 12px',
              background: '#dc2626',
              color: '#fef08a',
              fontWeight: 900,
              fontSize: '0.76rem',
              letterSpacing: '0.12em',
              borderRadius: '4px',
              marginBottom: '16px'
            }}
          >
            {SECRET_TEASER.badge}
          </div>
          <h2
            style={{
              margin: '0 0 18px 0',
              fontFamily: 'Bangers, sans-serif',
              fontSize: 'clamp(2rem, 4.5vw, 3rem)',
              letterSpacing: '0.06em',
              color: '#facc15'
            }}
          >
            {SECRET_TEASER.title}
          </h2>
          <video
            src="/assets/teaser_v2/tease_v2.mp4"
            controls
            autoPlay
            playsInline
            style={{
              width: '100%',
              aspectRatio: '16 / 9',
              background: '#000',
              borderRadius: '8px',
              border: '3px solid #facc15',
              boxShadow: '6px 6px 0 #11131a',
              marginBottom: '18px'
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '1rem', lineHeight: 1.7, color: '#e2e8f0' }}>
            {SECRET_TEASER.lines.map((line, i) => (
              <p key={i} style={{ margin: 0 }}>{line}</p>
            ))}
          </div>
          <div
            style={{
              marginTop: '24px',
              paddingTop: '14px',
              borderTop: '2px dashed #334155',
              fontFamily: 'Bangers, sans-serif',
              fontSize: '1.25rem',
              letterSpacing: '0.08em',
              color: '#94a3b8'
            }}
          >
            {SECRET_TEASER.footer}
          </div>
          <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setShowTeaser(false)}
              style={{
                fontFamily: 'Bangers, sans-serif',
                fontSize: '1.1rem',
                letterSpacing: '0.05em',
                padding: '9px 22px',
                background: '#e2e8f0',
                color: '#11131a',
                border: '3px solid #11131a',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              KEMBALI KE ARSIP
            </button>
            <button
              onClick={onClose}
              style={{
                fontFamily: 'Bangers, sans-serif',
                fontSize: '1.1rem',
                letterSpacing: '0.05em',
                padding: '9px 22px',
                background: '#facc15',
                color: '#11131a',
                border: '3px solid #11131a',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              TUTUP
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(15, 23, 42, 0.92)',
        backgroundImage: 'radial-gradient(#334155 1.8px, transparent 1.8px)',
        backgroundSize: '18px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px'
      }}
    >
      <div
        style={{
          width: 'min(940px, 100%)',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          background: '#f8f4e6',
          border: '5px solid #11131a',
          borderRadius: '10px',
          boxShadow: '10px 10px 0 #11131a',
          overflow: 'hidden',
          color: '#11131a'
        }}
      >
        {/* Header bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 18px',
            background: '#11131a',
            color: '#facc15'
          }}
        >
          <div>
            <div style={{ fontFamily: 'Bangers, sans-serif', fontSize: '1.55rem', letterSpacing: '0.06em' }}>
              🗂️ CATATAN TERSEMBUNYI — ARSIP RAHASIA V1
            </div>
            <div style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>
              Terbuka karena kamu telah menyelesaikan keempat ending. (Seluruh konten fiksi satir.)
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              fontFamily: 'Bangers, sans-serif',
              fontSize: '1rem',
              padding: '6px 14px',
              background: '#facc15',
              color: '#11131a',
              border: '2px solid #facc15',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            TUTUP
          </button>
        </div>

        {/* Body: Sidebar list + Document reader */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', flex: 1, overflowY: 'auto' }}>
          <div style={{ padding: '14px', background: '#ede6d1', borderRight: '3px solid #11131a', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {HIDDEN_NOTES.map((note) => {
              const isSelected = note.id === active.id;
              return (
                <button
                  key={note.id}
                  onClick={() => setSelectedId(note.id)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    background: isSelected ? (note.restricted ? '#fef2f2' : '#fef08a') : '#ffffff',
                    border: isSelected ? '3px solid #11131a' : '2px solid #94a3b8',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    color: '#11131a'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', fontWeight: 800, color: note.restricted ? '#dc2626' : '#475569' }}>
                    <span>{note.archiveNo}</span>
                    <span>{note.restricted ? '🔒 TERBATAS' : note.stamp}</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem', marginTop: '3px' }}>{note.title}</div>
                  <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: '2px' }}>{note.category}</div>
                </button>
              );
            })}
          </div>

          <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#64748b' }}>{active.archiveNo} • {active.dateOrStatus}</div>
                  <h3 style={{ margin: '4px 0 0 0', fontFamily: 'Bangers, sans-serif', fontSize: '1.85rem', letterSpacing: '0.04em' }}>
                    {active.title}
                  </h3>
                </div>
                <span
                  style={{
                    padding: '4px 10px',
                    border: `3px solid ${active.restricted ? '#dc2626' : '#11131a'}`,
                    color: active.restricted ? '#dc2626' : '#11131a',
                    fontWeight: 900,
                    fontSize: '0.78rem',
                    letterSpacing: '0.08em',
                    transform: 'rotate(-4deg)',
                    borderRadius: '4px'
                  }}
                >
                  {active.stamp}
                </span>
              </div>

              <hr style={{ border: 'none', borderTop: '2px dashed #94a3b8', margin: '14px 0' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.95rem', lineHeight: 1.7 }}>
                {active.body.map((para, i) => (
                  <p key={i} style={{ margin: 0 }}>{para}</p>
                ))}
              </div>
            </div>

            {active.restricted && (
              <div
                style={{
                  marginTop: '8px',
                  padding: '14px',
                  background: '#11131a',
                  borderRadius: '8px',
                  color: '#f8fafc',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>
                  Kamu telah mencapai arsip penghubung menuju Versi 2.
                </div>
                <button
                  onClick={() => setShowTeaser(true)}
                  style={{
                    fontFamily: 'Bangers, sans-serif',
                    fontSize: '1.1rem',
                    letterSpacing: '0.05em',
                    padding: '8px 18px',
                    background: '#facc15',
                    color: '#11131a',
                    border: '2px solid #facc15',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  BUKA SECRET POST-CREDIT TEASER
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
