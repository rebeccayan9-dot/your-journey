import { useEffect, useRef } from "react";
import { N as SHARED_N, PTS, homeDot } from "./dotSphere";

// "Scent releasing" — a slowly turning sphere made only of dots.
// • ~900 dots on a Fibonacci sphere; near dots are larger and brighter, far dots
//   recede, so the volume comes from the dots themselves (no filled gradient).
// • The sphere breathes on a 4.5s cycle (in ~ out), matching "close your eyes".
// • Its surface keeps morphing like a liquid blob: the folds swell on the inhale
//   and smooth back toward a sphere on the exhale.
// • Each breath sends one soft ripple down the surface, top to bottom.
// • Press and hold on it: nearby dots part around your finger; let go and they
//   drift back together.
// • Every so often a dot lifts off the surface and drifts up and away, like scent.
// Drawn on one canvas; pauses when hidden; a still frame under reduced motion.

const W = 402; // canvas covers the whole phone so dots can fly anywhere
const H = 874;
const CX = W / 2;
const CY = 491; // sphere centre on screen
const R = 130; // sphere radius at rest
const N = SHARED_N; // same dots as the Home orb
const BREATH = 4.5; // seconds per breath
const FOCAL = 520;

// warm palette: honey → apricot → coral → ember
const PALETTE: [number, number, number][] = [
  [246, 214, 140],
  [240, 170, 98],
  [226, 120, 84],
  [196, 82, 62],
];

function mix(t: number): [number, number, number] {
  const x = Math.min(0.999, Math.max(0, t)) * (PALETTE.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const a = PALETTE[i];
  const b = PALETTE[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

// Emotion wheel grid: 18px pattern, dots at 9+18i, inside a r=195 circle centred
// at (201, 365) — the wheel box sits at top 164 on that screen.
const GRID: { x: number; y: number }[] = [];
for (let gy = 9; gy < 402; gy += 18)
  for (let gx = 9; gx < 402; gx += 18)
    if (Math.hypot(gx - 201, gy - 201) <= 194) GRID.push({ x: gx, y: 164 + gy });
const GRID_RGB: [number, number, number] = [74, 55, 40];
const GRID_A = 0.18;
const GRID_R = 1.5;
const MORPH_T = 1.35; // seconds

type Wisp = { x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number; life: number; size: number; sway: number };

const INTRO_DUR = 0.9; // per dot
const INTRO_T = 0.04 + 0.28 + INTRO_DUR; // whole intro

export function DotOrb({ morph = false, onMorphDone, intro }: { morph?: boolean; onMorphDone?: () => void; intro?: { rot: number } }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const morphRef = useRef(morph);
  const doneRef = useRef(onMorphDone);
  morphRef.current = morph;
  doneRef.current = onMorphDone;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // Fibonacci sphere (unit vectors) + per-dot shimmer phase
    const pts = PTS.map((p) => ({ ...p })); // shared with the Home orb, index for index
    const proj = new Float32Array(N * 4); // sx, sy, depth, idx
    const last = new Float32Array(N * 7); // x, y, size, r, g, b, a as last drawn
    let mt = -1; // morph clock (seconds since Continue), -1 = not morphing
    let plan: { src: number; tx: number; ty: number; delay: number; dur: number; bend: number }[] = [];
    let fading: number[] = [];
    let finished = false;

    // Arriving from Home: each dot starts where it was on the Home orb.
    const introStart = intro
      ? Array.from({ length: N }, (_, i) => ({ ...homeDot(i, intro.rot), delay: 0.04 + (i / N) * 0.28 }))
      : null;
    let it = 0; // time since this screen appeared

    const buildPlan = () => {
      const used = new Uint8Array(N);
      // inner grid dots pick first so the centre fills in cleanly
      const order = GRID.map((g, i) => ({ g, i, d: Math.hypot(g.x - 201, g.y - 365) })).sort((a, b) => a.d - b.d);
      plan = order.map(({ g, d }) => {
        const gx = (g.x - 201) / 195, gy = (g.y - 365) / 195;
        let best = -1, bestCost = Infinity;
        for (let i = 0; i < N; i++) {
          if (used[i]) continue;
          const sx = (last[i * 7] - CX) / R, sy = (last[i * 7 + 1] - CY) / R;
          const back = proj[i * 4 + 2] < 0 ? 0.35 : 0; // prefer dots facing us
          const c = (sx - gx) ** 2 + (sy - gy) ** 2 + back;
          if (c < bestCost) { bestCost = c; best = i; }
        }
        used[best] = 1;
        return { src: best, tx: g.x, ty: g.y, delay: 0.05 + (d / 195) * 0.3 + Math.random() * 0.06, dur: 0.78 + Math.random() * 0.12, bend: (Math.random() - 0.5) * 2 };
      });
      fading = [];
      for (let i = 0; i < N; i++) if (!used[i]) fading.push(i);
    };
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

    const drawMorph = (dt: number) => {
      mt += dt;
      ctx.clearRect(0, 0, W, H);
      // halo fades out
      const ga = Math.max(0, 1 - mt / 0.5);
      if (ga > 0) { ctx.globalAlpha = 0.8 * ga; ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
      // leftover dots shrink and fade
      const fk = Math.min(1, mt / 0.5);
      if (fk < 1) for (const i of fading) {
        const o = i * 7, a = last[o + 6] * (1 - fk);
        if (a < 0.01) continue;
        ctx.fillStyle = `rgba(${last[o + 3] | 0},${last[o + 4] | 0},${last[o + 5] | 0},${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(last[o], last[o + 1], last[o + 2] * (1 - 0.6 * fk), 0, Math.PI * 2); ctx.fill();
      }
      // travelling dots arc into the grid and take on its colour and size
      for (const m of plan) {
        const o = m.src * 7;
        const k = ease(Math.min(1, Math.max(0, (mt - m.delay) / m.dur)));
        const sx = last[o], sy = last[o + 1];
        const dx = m.tx - sx, dy = m.ty - sy, len = Math.hypot(dx, dy) || 1;
        const arc = Math.sin(Math.PI * k) * Math.min(60, len * 0.35) * m.bend; // curved flight
        const x = sx + dx * k + (-dy / len) * arc;
        const y = sy + dy * k + (dx / len) * arc;
        // keep their warm colour and size in flight; settle into the grid's look on landing
        const ck = k * k * k;
        const r = last[o + 3] + (GRID_RGB[0] - last[o + 3]) * ck;
        const g = last[o + 4] + (GRID_RGB[1] - last[o + 4]) * ck;
        const b = last[o + 5] + (GRID_RGB[2] - last[o + 5]) * ck;
        const a = Math.max(last[o + 6], 0.55) * (1 - ck) + GRID_A * ck;
        const sz = Math.max(last[o + 2], 1.6) * (1 - k * k) + GRID_R * k * k;
        ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(x, y, sz, 0, Math.PI * 2); ctx.fill();
      }
      if (mt >= MORPH_T && !finished) {
        finished = true;
        doneRef.current?.();
      }
    };

    const light = { x: -0.45, y: -0.55, z: 0.7 }; // upper-left, toward viewer
    const ll = Math.hypot(light.x, light.y, light.z);
    light.x /= ll;
    light.y /= ll;
    light.z /= ll;

    const wisps: Wisp[] = [];
    let nextWisp = 0;

    const glow = ctx.createRadialGradient(CX, CY, R * 0.2, CX, CY, R * 1.6);
    glow.addColorStop(0, "rgba(240, 185, 143, 0.2)");
    glow.addColorStop(0.55, "rgba(250, 170, 120, 0.12)");
    glow.addColorStop(1, "rgba(250, 170, 120, 0)");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastT = performance.now();
    let t = 0;

    // touch: pointer in canvas coordinates, eased strength 0..1
    const touch = { x: CX, y: CY, down: false, k: 0 };
    const toLocal = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const sc = r.width / W || 1; // the phone may be scaled to fit the window
      return { x: (e.clientX - r.left) / sc, y: (e.clientY - r.top) / sc };
    };
    const onDown = (e: PointerEvent) => {
      const p = toLocal(e);
      if (Math.hypot(p.x - CX, p.y - CY) > R * 1.25) return; // only on the sphere
      touch.down = true;
      Object.assign(touch, p);
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (touch.down) Object.assign(touch, toLocal(e));
    };
    const onUp = () => (touch.down = false);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      if (morphRef.current) {
        if (reduce) { if (!finished) { finished = true; doneRef.current?.(); } return; }
        if (mt < 0) { mt = 0; buildPlan(); }
        drawMorph(dt);
        if (!finished || mt < MORPH_T + 0.1) raf = requestAnimationFrame(draw);
        return;
      }
      t += dt;
      it += dt;
      const introOn = !!introStart && it < INTRO_T;
      const introK = introStart ? Math.min(1, it / INTRO_T) : 1;

      const breath = 0.5 - 0.5 * Math.cos((t / BREATH) * Math.PI * 2); // 0 → 1 → 0
      const radius = R * (0.95 + 0.08 * breath);
      const morph = 0.045 + 0.085 * breath; // fold depth swells on the inhale
      const cyc = (t / BREATH) % 1;
      const waveY = -1.35 + 2.7 * cyc; // ripple travels top → bottom once per breath
      const waveAmp = 0.07 * Math.sin(Math.PI * cyc); // fades in and out at the ends
      if (introStart && it < INTRO_T) touch.down = false;
      touch.k += ((touch.down ? 1 : 0) - touch.k) * Math.min(1, dt * (touch.down ? 7 : 2.2));
      const rotY = t * 0.22;
      const rotX = -0.32 + Math.sin(t * 0.17) * 0.06;
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);

      ctx.clearRect(0, 0, W, H);

      // soft warm halo that swells with the breath
      ctx.globalAlpha = (0.65 + 0.35 * breath) * introK;
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;

      // project the sphere
      for (let i = 0; i < N; i++) {
        const p = pts[i];
        const shimmer = 1 + 0.018 * Math.sin(t * 1.6 + p.ph);
        // rotate Y then X
        let x = p.x * cy + p.z * sy;
        let z = -p.x * sy + p.z * cy;
        let y = p.y * cx - z * sx;
        z = p.y * sx + z * cx;
        // liquid morph in the sphere's own space (so folds turn with it)
        const n =
          0.55 * Math.sin(2.1 * p.x + 1.7 * p.y + t * 0.9) * Math.cos(1.8 * p.z - t * 0.7) +
          0.45 * Math.sin(3.3 * p.y - 2.2 * p.z + t * 1.3) * Math.sin(2.7 * p.x + t * 0.5);
        // ripple in view space
        const dy = y - waveY;
        const ripple = waveAmp * Math.exp(-(dy * dy) / 0.035);
        const k = radius * shimmer * (1 + morph * n + ripple);
        const s = FOCAL / (FOCAL - z * k);
        let px = CX + x * k * s;
        let py = CY + y * k * s;
        if (touch.k > 0.001) {
          const ddx = px - touch.x, ddy = py - touch.y;
          const d = Math.hypot(ddx, ddy) || 1;
          if (d < 110) {
            const f = 1 - d / 110;
            const push = touch.k * f * f * 34 * (0.6 + 0.4 * (z + 1) / 2);
            px += (ddx / d) * push;
            py += (ddy / d) * push;
          }
        }
        proj[i * 4] = px;
        proj[i * 4 + 1] = py;
        proj[i * 4 + 2] = z; // -1 back … 1 front
        proj[i * 4 + 3] = i;
        // stash rotated normal's light term in the point for colour
        (p as any).l = x * light.x + y * light.y + z * light.z;
        (p as any).ry = y;
      }

      // draw back-to-front
      const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => proj[a * 4 + 2] - proj[b * 4 + 2]);
      for (const i of order) {
        const depth = proj[i * 4 + 2];
        const front = (depth + 1) / 2; // 0 back … 1 front
        const p = pts[i] as any;
        const lit = Math.max(0, p.l);
        // colour: lit side honey, shadow side ember; latitude adds a little warmth below
        const [r, g, b] = mix(0.95 - lit * 1.0 + (p.ry + 1) * 0.1 + (1 - front) * 0.15);
        const size = 0.45 + front * front * 2.3 + lit * 0.9;
        const alpha = 0.08 + Math.pow(front, 1.4) * 0.9;
        let X = proj[i * 4], Y = proj[i * 4 + 1], S = size, A = alpha, rr = r, gg = g, bb = b;
        if (introOn) {
          const st = introStart![i];
          const k = ease(Math.min(1, Math.max(0, (it - st.delay) / INTRO_DUR)));
          const kc = k * k; // home-orb colour → sphere palette, a little later than the move
          X = st.x + (X - st.x) * k;
          Y = st.y + (Y - st.y) * k;
          S = st.size + (size - st.size) * k;
          A = st.a + (alpha - st.a) * k;
          rr = 220 + (r - 220) * kc;
          gg = 143 + (g - 143) * kc;
          bb = 85 + (b - 85) * kc;
        }
        ctx.fillStyle = `rgba(${rr | 0},${gg | 0},${bb | 0},${A.toFixed(3)})`;
        const o = i * 7;
        last[o] = X; last[o + 1] = Y; last[o + 2] = S;
        last[o + 3] = rr; last[o + 4] = gg; last[o + 5] = bb; last[o + 6] = A;
        ctx.beginPath();
        ctx.arc(X, Y, S, 0, Math.PI * 2);
        ctx.fill();
      }

      // released scent: dots lift off the front/upper surface and drift up and away
      if (!reduce && !introOn) {
        nextWisp -= dt;
        if (nextWisp <= 0 && wisps.length < 60) {
          nextWisp = 0.05 + Math.random() * 0.1;
          const i = (Math.random() * N) | 0;
          const sxp = proj[i * 4], syp = proj[i * 4 + 1], d = proj[i * 4 + 2];
          if (d > -0.1) {
            const nx = (sxp - CX) / radius, ny = (syp - CY) / radius;
            wisps.push({
              x: sxp, y: syp, z: d,
              vx: nx * 14 + (Math.random() - 0.5) * 6,
              vy: ny * 10 - 18 - Math.random() * 16,
              vz: 0,
              age: 0,
              life: 2.6 + Math.random() * 2.2,
              size: 1.6 + Math.random() * 1.8,
              sway: Math.random() * Math.PI * 2,
            });
          }
        }
        for (let w = wisps.length - 1; w >= 0; w--) {
          const p = wisps[w];
          p.age += dt;
          if (p.age >= p.life) {
            wisps.splice(w, 1);
            continue;
          }
          const k = p.age / p.life;
          p.x += (p.vx + Math.sin(t * 1.4 + p.sway) * 6) * dt;
          p.y += p.vy * dt;
          p.vy -= 3 * dt; // gentle lift
          const a = Math.sin(Math.PI * Math.min(1, k * 1.1)) * 0.85;
          const [r, g, b] = mix(0.1 + k * 0.35);
          ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - k * 0.45), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      lastT = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    document.addEventListener("visibilitychange", onVis);
    if (reduce) {
      t = BREATH / 2; // a calm, full-breath still
      draw(performance.now());
    } else start();

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  useEffect(() => {
    if (morph && window.matchMedia("(prefers-reduced-motion: reduce)").matches) onMorphDone?.();
  }, [morph, onMorphDone]);

  return <canvas ref={ref} aria-hidden="true" style={{ width: W, height: H, display: "block", pointerEvents: morph ? "none" : "auto", touchAction: "none" }} />;
}
