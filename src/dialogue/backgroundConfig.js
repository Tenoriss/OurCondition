/**
 * Developer-provided & generated 2D comic backgrounds for dialogue popups.
 * Supports:
 * - Opening scene backgrounds by scene index (0..7)
 * - Punchline choice backgrounds by `${sceneIdx}_${choiceKey}` (e.g. '0_B')
 */
export const DIALOGUE_BACKGROUNDS = {
  // Opening scene backgrounds
  0: '/assets/backgrounds/office.png',        // Adegan 1: Kantor Kementerian
  3: '/assets/backgrounds/4A_sawah_door.png', // Adegan 4: Hari Peresmian (Kopdes & spanduk)

  // Punchline choice backgrounds (shown during reaction dialogue)
  '0_B': '/assets/backgrounds/1B_forest_chart.png', // 1B: Koperasi di hutan + grafik naik
  '0_C': '/assets/backgrounds/1C_graveyard.png',    // 1C: Koperasi di tepi jurang/kuburan
  '1_B': '/assets/backgrounds/2B_kades_signs.png',  // 2B: KETUA: KADES & PENGAWAS: KADES
  '2_A': '/assets/backgrounds/3A_coins_bridge.png', // 3A: Tumpukan koin & jembatan patah
  '3_A': '/assets/backgrounds/4A_sawah_door.png',   // 4A: Spanduk peresmian, pintu ke sawah
  '3_C': '/assets/backgrounds/4C_barracks.png',     // 4C: Lapangan barak BARIS!
  '4_A': '/assets/backgrounds/5A_42m_ha.png',       // 5A: Papan 4,2 JUTA HA! di lahan gersang
  '6_B': '/assets/backgrounds/7B_four_signs.png',   // 7B: 4 papan klaim tumpang tindih
  '7_C': '/assets/backgrounds/8C_kopdes_truck.png'  // 8C: Truk KOPDES di depan koperasi tutup
};

export function getDialogueBackground(sceneIdx, choiceKey = null) {
  if (choiceKey) {
    const key = `${sceneIdx}_${choiceKey}`;
    if (DIALOGUE_BACKGROUNDS[key]) return DIALOGUE_BACKGROUNDS[key];
  }
  return DIALOGUE_BACKGROUNDS[sceneIdx] || null;
}
