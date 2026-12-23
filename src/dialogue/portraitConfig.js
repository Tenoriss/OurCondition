/**
 * Configurable asset paths for developer-provided 2D full-body illustrations.
 * Place transparent PNG or WebP files inside `public/assets/portraits/<character>/<emotion>.png`.
 * The dialogue system will never generate or replace these artworks.
 */
export const PORTRAIT_CONFIG = {
  bos: {
    basePath: '/assets/portraits/bos',
    ext: 'png',
    scale: 1,
    offsetY: 0
  },
  kades: {
    basePath: '/assets/portraits/kades',
    ext: 'png',
    scale: 1,
    offsetY: 0
  },
  sari: {
    basePath: '/assets/portraits/sari',
    ext: 'png',
    scale: 1,
    offsetY: 0
  },
  kamu: {
    basePath: '/assets/portraits/kamu',
    ext: 'png',
    scale: 1,
    offsetY: 0
  },
  manajer: {
    basePath: '/assets/portraits/manajer',
    ext: 'png',
    scale: 1,
    offsetY: 0
  }
};

export function getPortraitSrc(who, emotion = 'neutral') {
  const cfg = PORTRAIT_CONFIG[who] || PORTRAIT_CONFIG.bos;
  return `${cfg.basePath}/${emotion}.${cfg.ext}?v=6`;
}
