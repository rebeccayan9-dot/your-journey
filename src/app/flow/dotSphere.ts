// One set of dots shared by the Home orb and the "Close your eyes" sphere, so
// dot i on Home flies to dot i on the next screen.

export const N = 900;

const golden = Math.PI * (3 - Math.sqrt(5));
export const PTS = Array.from({ length: N }, (_, i) => {
  const y = 1 - (i / (N - 1)) * 2; // top (1) → bottom (-1)
  const r = Math.sqrt(1 - y * y);
  const th = i * golden;
  return { x: Math.cos(th) * r, y, z: Math.sin(th) * r, ph: (i * 2.399) % (Math.PI * 2) };
});

// Home orb, in phone coordinates (the orb's inner circle is centred at 201, 277)
export const HOME = { cx: 201, cy: 277, r: 100, tilt: -0.3, spin: 0.15 };

export type HomeDot = { x: number; y: number; size: number; a: number };

/** Where dot i sits on the Home orb for a given spin angle (front half only). */
export function homeDot(i: number, rot: number): HomeDot {
  const p = PTS[i];
  const cy = Math.cos(rot), sy = Math.sin(rot);
  const cx = Math.cos(HOME.tilt), sx = Math.sin(HOME.tilt);
  const x = p.x * cy + p.z * sy;
  let z = -p.x * sy + p.z * cy;
  const y = p.y * cx - z * sx;
  z = p.y * sx + z * cx;
  const front = (z + 1) / 2;
  // Softer than the capture sphere, and quieter still behind the orb's label,
  // so "Capture a new memory" reads clearly. The sphere starts from these same
  // values when it morphs, so nothing pops.
  const lx = x * HOME.r, ly = y * HOME.r;
  const behindLabel = Math.exp(-(lx * lx) / (2 * 70 * 70)) * Math.exp(-((ly - 22) * (ly - 22)) / (2 * 38 * 38));
  return {
    x: HOME.cx + lx,
    y: HOME.cy + ly,
    size: 0.55 + front * 1.15,
    a: z > 0 ? (0.18 + 0.5 * z) * (1 - 0.75 * behindLabel) : 0,
  };
}
