import React, { useEffect, useRef, useState } from 'react';
import { getConversation, DIALOGUE_CONVERSATIONS } from './dialogue/DialogueData.js';
import { useDialogueManager } from './dialogue/DialogueManager.js';
import { saveManager } from './systems/save/SaveManager.js';
import CoverScreen from './components/CoverScreen.jsx';
import OpenWorldCanvas from './components/OpenWorldCanvas.jsx';
import EndingScreen from './components/EndingScreen.jsx';
import NPCInteraction from './components/dialogue/NPCInteraction.jsx';
import DialogueUI from './components/dialogue/DialogueUI.jsx';
import PrologueOverlay from './components/dialogue/PrologueOverlay.jsx';
import SceneIntroOverlay from './components/dialogue/SceneIntroOverlay.jsx';

const clamp = (v) => Math.max(0, Math.min(100, v));

export default function App() {
  const [screen, setScreen] = useState('start');
  const [idx, setIdx] = useState(0);
  const [laporan, setLaporan] = useState(0);
  const [lapangan, setLapangan] = useState(60);
  const [warga, setWarga] = useState(60);
  const [history, setHistory] = useState([]);
  const [savedProgress, setSavedProgress] = useState(() => saveManager.getActiveRun());
  const [nearNpc, setNearNpc] = useState(false);
  const [consequenceKey, setConsequenceKey] = useState(null);
  const [sfxText, setSfxText] = useState(null);
  const [muted, setMuted] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [endingLoadPct, setEndingLoadPct] = useState(null);
  const bgmRef = useRef(null);
  const bgmSrcRef = useRef('');
  const videoPlayingRef = useRef(false);
  videoPlayingRef.current = videoPlaying;

  useEffect(() => {
    const src =
      screen === 'start'
        ? '/assets/audio/bgm_cover.mp3'
        : screen === 'ending'
          ? '/assets/audio/bgm_ending.mp3'
          : idx === 0 || idx === 2
            ? '/assets/audio/bgm_city.mp3'
            : '/assets/audio/bgm_village.mp3';

    if (!bgmRef.current) {
      const a = new Audio();
      a.loop = true;
      a.volume = 0;
      bgmRef.current = a;
    }

    if (bgmSrcRef.current !== src) {
      bgmSrcRef.current = src;
      bgmRef.current.src = src;
      bgmRef.current.volume = 0;
    }

    let fadeTimer;
    const fadeIn = () => {
      if (!bgmRef.current) return;
      const target = 0.06;
      bgmRef.current.volume = 0;
      fadeTimer = setInterval(() => {
        if (!bgmRef.current) {
          clearInterval(fadeTimer);
          return;
        }
        const next = Math.min(target, bgmRef.current.volume + 0.004);
        bgmRef.current.volume = next;
        if (next >= target) clearInterval(fadeTimer);
      }, 120);
    };

    let unlock = null;
    if (muted || videoPlaying) {
      bgmRef.current.pause();
    } else {
      bgmRef.current.play().then(fadeIn).catch(() => {
        unlock = () => {
          if (bgmRef.current && !muted && !videoPlayingRef.current) {
            bgmRef.current.play().then(fadeIn).catch(() => {});
          }
          window.removeEventListener('pointerdown', unlock);
          window.removeEventListener('keydown', unlock);
        };
        window.addEventListener('pointerdown', unlock, { once: true });
        window.addEventListener('keydown', unlock, { once: true });
      });
    }
    return () => {
      clearInterval(fadeTimer);
      if (unlock) {
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
      }
    };
  }, [screen, idx, muted, videoPlaying]);
  const [showHelp, setShowHelp] = useState(false);
  const [showPrologue, setShowPrologue] = useState(false);
  const [showSceneIntro, setShowSceneIntro] = useState(false);
  const audioRef = useRef(null);
  const dpadRef = useRef({ x: 0, z: 0 });

  const conversation = getConversation(idx);

  const playTone = (freq, dur, type = 'square') => {
    if (muted) return;
    try {
      if (!audioRef.current) {
        audioRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.55, ctx.currentTime + dur);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {
      // ignore audio errors
    }
  };

  const dlg = useDialogueManager({
    onChoiceSelected: (choice) => {
      setLaporan((v) => clamp(v + choice.delta[0]));
      setLapangan((v) => clamp(v + choice.delta[1]));
      setWarga((v) => clamp(v + choice.delta[2]));
      setConsequenceKey(choice.scene);
      setSfxText(choice.sfx);
      setHistory((h) => [
        ...h,
        { scene: conversation.title, choice: `${choice.key}. ${choice.label}`, result: choice.result }
      ]);
      playTone(choice.delta[1] >= 0 ? 460 : 220, 0.14);
    },
    onConversationComplete: () => {
      playTone(420, 0.1);
      setSfxText(null);
      setConsequenceKey(null);
      setNearNpc(false);
      if (idx < DIALOGUE_CONVERSATIONS.length - 1) {
        setIdx((i) => i + 1);
        setShowSceneIntro(true);
      } else {
        saveManager.clearActiveRun();
        setSavedProgress(null);
        setEndingLoadPct(0);
        let pct = 0;
        const iv = setInterval(() => {
          pct = Math.min(100, pct + 4);
          setEndingLoadPct(pct);
          if (pct >= 100) {
            clearInterval(iv);
            setTimeout(() => {
              setEndingLoadPct(null);
              setScreen('end');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 350);
          }
        }, 70);
      }
    }
  });

  // Auto-save progress locally through centralized SaveManager
  useEffect(() => {
    if (screen !== 'game') return;
    if (idx === 0 && history.length === 0) return;
    const data = { idx, laporan, lapangan, warga, history };
    saveManager.saveActiveRun(data);
    setSavedProgress(data);
  }, [screen, idx, laporan, lapangan, warga, history]);

  const continueGame = () => {
    const p = savedProgress || saveManager.getActiveRun();
    if (!p) return startGame();
    playTone(520, 0.12);
    setIdx(p.idx);
    setLaporan(p.laporan ?? 0);
    setLapangan(p.lapangan ?? 60);
    setWarga(p.warga ?? 60);
    setHistory(Array.isArray(p.history) ? p.history : []);
    setNearNpc(false);
    setConsequenceKey(null);
    setSfxText(null);
    dlg.closeDialogue();
    setShowPrologue(false);
    setShowSceneIntro(true);
    setScreen('game');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startGame = () => {
    playTone(520, 0.12);
    saveManager.clearActiveRun();
    setSavedProgress(null);
    setIdx(0);
    setLaporan(0);
    setLapangan(60);
    setWarga(60);
    setHistory([]);
    setNearNpc(false);
    setConsequenceKey(null);
    setSfxText(null);
    dlg.closeDialogue();
    setShowPrologue(true);
    setShowSceneIntro(false);
    setScreen('game');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setDpad = (x, z) => {
    dpadRef.current = { x, z };
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <svg className="brand-icon" viewBox="0 0 40 40" aria-hidden="true">
              <polygon
                points="20,2 25,13 37,10 29,20 38,28 26,27 22,38 17,27 5,31 12,21 4,12 16,13"
                fill="#ffd23f"
                stroke="#090b10"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <polygon points="21,11 16,22 21,22 19,30 25,18 20,18" fill="#090b10" />
            </svg>
            <span className="brand-title">LAPORAN SELESAI*</span>
          </div>
          <div className="top-actions">
            <button
              className="icon-btn"
              type="button"
              aria-label="Suara efek"
              onClick={() => {
                setMuted((m) => !m);
                if (muted) playTone(520, 0.08, 'triangle');
              }}
            >
              {muted ? '🔇' : '🔊'}
            </button>
            <button
              className="icon-btn"
              type="button"
              aria-label="Bantuan"
              onClick={() => setShowHelp(true)}
            >
              ?
            </button>
          </div>
        </div>
      </header>

      {screen !== 'start' && (
        <div className="hud">
          <div className="hud-inner">
            <div className="meter">
              <div className="meter-head"><span>Laporan</span><span className="meter-val">{laporan}</span></div>
              <div className="meter-bar"><div className="meter-fill lap" style={{ width: `${laporan}%` }} /></div>
            </div>
            <div className="meter">
              <div className="meter-head"><span>Lapangan</span><span className="meter-val">{lapangan}</span></div>
              <div className="meter-bar"><div className="meter-fill fld" style={{ width: `${lapangan}%` }} /></div>
            </div>
            <div className="meter">
              <div className="meter-head"><span>Warga</span><span className="meter-val">{warga}</span></div>
              <div className="meter-bar"><div className="meter-fill wrg" style={{ width: `${warga}%` }} /></div>
            </div>
            <div className="hud-step">
              Adegan {Math.min(idx + 1, DIALOGUE_CONVERSATIONS.length)} / {DIALOGUE_CONVERSATIONS.length}
            </div>
          </div>
        </div>
      )}

      <main className="wrap">
        {screen === 'start' && (
          <CoverScreen
            onStart={startGame}
            savedProgress={savedProgress}
            onContinue={continueGame}
            onVideoOpenChange={setVideoPlaying}
            onSaveImported={(imported) => {
              setSavedProgress(imported?.progress?.activeRun || null);
            }}
            onOpenEndings={() => {
              setScreen('end');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {screen === 'game' && (
          <section className="world-shell">
            <OpenWorldCanvas
              sceneIdx={idx}
              npcType={conversation.npc.who}
              npcLabel={conversation.npc.name.toUpperCase()}
              consequenceKey={consequenceKey}
              inputRef={dpadRef}
              onApproach={setNearNpc}
              dialogOpen={dlg.isOpen || showPrologue || showSceneIntro}
            />

            <div className="halftone-overlay" />

            <div className="caption-box">
              <span className="caption-act">{conversation.act}</span>
              <span className="caption-title">{conversation.title}</span>
            </div>

            {sfxText && <div key={sfxText} className="sfx-text">{sfxText}</div>}

            {showPrologue && (
              <PrologueOverlay onDone={() => setShowPrologue(false)} />
            )}

            {showSceneIntro && (
              <SceneIntroOverlay
                sceneIdx={idx}
                prevEntry={history[history.length - 1]}
                onDone={() => setShowSceneIntro(false)}
              />
            )}

            {!dlg.isOpen && !showPrologue && !showSceneIntro && (
              <>
                <NPCInteraction
                  npcName={conversation.npc.name}
                  near={nearNpc}
                  onTalk={dlg.openDialogue}
                />
                <div className="world-hint-pill">
                  {nearNpc
                    ? `Dekat ${conversation.npc.name}! Tekan E untuk bicara`
                    : 'Gunakan WASD / Panah untuk berjalan'}
                </div>
                <div className="dpad" aria-label="Kontrol arah">
                  <button
                    type="button"
                    className="dpad-btn dpad-up"
                    onPointerDown={() => setDpad(0, -1)}
                    onPointerUp={() => setDpad(0, 0)}
                    onPointerLeave={() => setDpad(0, 0)}
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    className="dpad-btn dpad-left"
                    onPointerDown={() => setDpad(-1, 0)}
                    onPointerUp={() => setDpad(0, 0)}
                    onPointerLeave={() => setDpad(0, 0)}
                  >
                    ◀
                  </button>
                  <button
                    type="button"
                    className="dpad-btn dpad-down"
                    onPointerDown={() => setDpad(0, 1)}
                    onPointerUp={() => setDpad(0, 0)}
                    onPointerLeave={() => setDpad(0, 0)}
                  >
                    ▼
                  </button>
                  <button
                    type="button"
                    className="dpad-btn dpad-right"
                    onPointerDown={() => setDpad(1, 0)}
                    onPointerUp={() => setDpad(0, 0)}
                    onPointerLeave={() => setDpad(0, 0)}
                  >
                    ▶
                  </button>
                </div>
              </>
            )}

            {dlg.isOpen && (
              <DialogueUI
                conversation={conversation}
                phase={dlg.phase}
                lineIndex={dlg.lineIndex}
                selectedChoice={dlg.selectedChoice}
                onAdvance={dlg.advanceLine}
                onChoose={dlg.chooseOption}
                onFinish={dlg.finishConversation}
                isLastScene={idx === DIALOGUE_CONVERSATIONS.length - 1}
              />
            )}
          </section>
        )}

        {screen === 'end' && (
          <EndingScreen
            laporan={laporan}
            lapangan={lapangan}
            warga={warga}
            history={history}
            onRestart={startGame}
            onHome={() => {
              setScreen('start');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {showHelp && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.target === e.currentTarget && setShowHelp(false)}
        >
          <div className="modal">
            <h2>Tentang TARGET 80.000</h2>
            <p>
              Berjalanlah di dunia 3D menggunakan tombol <strong>WASD / Panah</strong> (atau D-pad di layar)
              menuju karakter di lingkaran kuning. Saat dekat, tekan <strong>E</strong> (atau klik tombol)
              untuk membuka <strong>dialog komik interaktif</strong>.
            </p>
            <p>
              Saat dialog terbuka, tekan <strong>Enter / Spasi / klik panel</strong> untuk lanjut, dan
              tekan <strong>1 / 2 / 3</strong> (atau <strong>A / B / C</strong>) untuk memilih respons.
            </p>
            <button className="cta-btn secondary" type="button" onClick={() => setShowHelp(false)}>
              Tutup
            </button>
          </div>
        </div>
      )}
      {endingLoadPct !== null && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            background: '#090d16',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
            color: '#f8fafc'
          }}
        >
          <div style={{ fontFamily: 'Bangers, sans-serif', fontSize: '2rem', color: '#facc15', letterSpacing: '0.06em', marginBottom: '12px' }}>
            MEMERIKSA LAPORAN AKHIR...
          </div>
          <p style={{ margin: '0 0 20px 0', maxWidth: '460px', fontSize: '0.98rem', lineHeight: 1.5, color: '#e2e8f0' }}>
            Kami sedang mempersiapkan hasil akhirmu untuk melihat ending mana yang kamu pecahkan...
          </p>
          <div
            style={{
              width: 'min(360px, 90%)',
              height: '20px',
              border: '3px solid #facc15',
              borderRadius: '999px',
              overflow: 'hidden',
              background: '#1e293b'
            }}
          >
            <div
              style={{
                width: `${endingLoadPct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #facc15, #22c55e)',
                transition: 'width 0.08s linear'
              }}
            />
          </div>
          <div style={{ marginTop: '10px', fontWeight: 800, color: '#facc15', fontSize: '0.95rem' }}>
            {endingLoadPct}%
          </div>
        </div>
      )}
    </>
  );
}
