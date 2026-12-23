import { SCENES } from '../data/scenes.js';

/**
 * Infers a character expression from speaker + line text so portraits
 * automatically feel alive while keeping structured overrides possible.
 */
function inferExpression(who, text) {
  const t = (text || '').toLowerCase();
  if (t.includes('?!') || t.includes('wah') || t.includes('wow') || t.includes('80.000')) {
    return 'surprised';
  }
  if (t.includes('?') || t.includes('mana') || t.includes('apa') || t.includes('kok')) {
    return who === 'bos' ? 'confused' : 'confused';
  }
  if (t.includes('mundur') || t.includes('salah') || t.includes('tidak pernah')) {
    return 'angry';
  }
  if (t.includes('maaf') || t.includes('pelan') || t.includes('jauh') || t.includes('kecil')) {
    return 'sad';
  }
  if (t.includes('setuju') || t.includes('naik terus') || t.includes('cantik') || t.includes('aman') || t.includes('jujur') || t.includes('terbuka') || t.includes('nyata')) {
    return 'happy';
  }
  return 'neutral';
}

/**
 * Structured dialogue conversations built from existing SCENES data.
 * Each conversation supports:
 * - id, act, title, npc { who, name }
 * - opening: [{ who, name, text, emotion }]
 * - choices: [{ key, label, delta, scene, sfx, result, react: [{ who, name, text, emotion }] }]
 */
export const DIALOGUE_CONVERSATIONS = SCENES.map((sc, index) => {
  const lead = sc.opening.find((l) => l.who !== 'kamu') || { who: 'bos', name: 'Pak Bos Target' };
  return {
    id: `scene_${index + 1}`,
    index,
    act: sc.act,
    title: sc.title,
    npc: { who: lead.who, name: lead.name },
    opening: sc.opening.map((line) => ({
      ...line,
      emotion: line.emotion || inferExpression(line.who, line.text)
    })),
    choices: sc.choices.map((ch) => ({
      ...ch,
      react: ch.react.map((line) => ({
        ...line,
        emotion: line.emotion || inferExpression(line.who, line.text)
      }))
    }))
  };
});

export function getConversation(index) {
  return DIALOGUE_CONVERSATIONS[index] || DIALOGUE_CONVERSATIONS[0];
}
