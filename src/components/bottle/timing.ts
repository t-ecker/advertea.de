/**
 * Drehwinkel pro Frame, normiert auf 0–1 (aus renders/motion-turnback*.json).
 * turn-back bremst bei Frame 120 (Nährwerte) ab und dreht in 12 weiteren Frames zum Bio-Siegel.
 * Damit die Drehung beim Scrollen gleichmäßig wirkt, rechnet HomeScroll den Fortschritt über
 * den Winkel statt über die Frame-Nummer (frameProgress).
 */
export const TURN_BACK_ANGLES: readonly number[] = [
  0, 0.0001, 0.0004, 0.0014, 0.0032, 0.0059, 0.0097, 0.0145, 0.0204, 0.0272, 0.0348, 0.043, 0.0515,
  0.06, 0.0685, 0.077, 0.0855, 0.094, 0.1025, 0.111, 0.1195, 0.128, 0.1365, 0.145, 0.1535, 0.162,
  0.1705, 0.179, 0.1875, 0.196, 0.2045, 0.213, 0.2216, 0.2301, 0.2386, 0.2471, 0.2556, 0.2641,
  0.2726, 0.2811, 0.2896, 0.2981, 0.3066, 0.3151, 0.3236, 0.3321, 0.3406, 0.3491, 0.3576, 0.3661,
  0.3746, 0.3831, 0.3917, 0.4002, 0.4087, 0.4172, 0.4257, 0.4342, 0.4427, 0.4512, 0.4597, 0.4682,
  0.4767, 0.4852, 0.4937, 0.5022, 0.5107, 0.5192, 0.5277, 0.5362, 0.5447, 0.5532, 0.5618, 0.5703,
  0.5788, 0.5873, 0.5958, 0.6043, 0.6128, 0.6213, 0.6298, 0.6383, 0.6468, 0.6553, 0.6638, 0.6723,
  0.6808, 0.6893, 0.6978, 0.7063, 0.7148, 0.7233, 0.7318, 0.7404, 0.7489, 0.7574, 0.7659, 0.7744,
  0.7829, 0.7914, 0.7999, 0.8084, 0.8169, 0.8254, 0.8339, 0.8424, 0.8509, 0.8594, 0.8679, 0.8761,
  0.8837, 0.8905, 0.8963, 0.9012, 0.9049, 0.9077, 0.9095, 0.9104, 0.9108, 0.9109, 0.9142, 0.9224,
  0.9307, 0.9389, 0.9472, 0.9554, 0.9637, 0.9719, 0.9802, 0.9884, 0.9967, 1,
];

/** Wie beim Render: linear mit weichen Rampen (je 10 % Smoothstep) */
function ramp(t: number): number {
  const v = 1 / 0.9;
  const head = (x: number) => x ** 3 - x ** 4 / 2;
  if (t <= 0.1) return v * 0.1 * head(t / 0.1);
  if (t >= 0.9) return 1 - v * 0.1 * head((1 - t) / 0.1);
  return v * (t - 0.05);
}

/** Scroll-Fortschritt (0–1) → Frame-Fortschritt (0–1), sodass der Winkel gleichmäßig läuft */
export function frameProgress(angles: readonly number[], progress: number): number {
  const last = angles.length - 1;
  if (last < 1) return progress;
  const target = ramp(Math.min(Math.max(progress, 0), 1));
  let i = 0;
  while (i < last - 1 && (angles[i + 1] ?? 1) < target) i++;
  const a = angles[i] ?? 0;
  const b = angles[i + 1] ?? 1;
  const f = b > a ? (target - a) / (b - a) : 0;
  return (i + Math.min(Math.max(f, 0), 1)) / last;
}
