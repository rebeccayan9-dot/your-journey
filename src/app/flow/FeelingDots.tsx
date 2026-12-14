import { useEffect, useRef } from "react";

// The feeling spiral, alive.
// • 160 dots on a golden-angle spiral that breathes (4.5s) and turns slowly; a
//   soft ripple runs outward from the centre on every breath.
// • The slider reshapes it: unpleasant pulls the spiral in tight, makes it
//   restless and shifts it toward muted red; pleasant opens the arms wide, calms
//   it and warms it through sand to sage.
// • On arrival the dots bloom out from the centre.
// • On Complete they fly down and gather into the next screen's first bubble.
// One full-phone canvas, under the controls (it never takes the pointer).

const W = 402;
const H = 874;
const CX = 201;
const CY = 232; // spiral centre on screen
const N = 160;
const BREATH = 4.5;
const GOLD = 2.39996;

// next screen's first bubble ("It was a .. Pleasant Moment"): 321px, centre (201, 536)
const BUBBLE = { cx: 201, cy: 536, r: 156, half: 160.5, corner: 124, rgb: [240, 185, 143] as [number, number, number] };
const MORPH_T = 1.25;

// unpleasant → pleasant
const STOPS: [number, [number, number, number]][] = [
  [0, [196, 104, 104]],
  [0.3, [226, 140, 132]],
  [0.5, [204, 152, 92]],
  [0.75, [146, 184, 126]],
  [1, [112, 184, 124]],
];
function colorAt(v: number): [number, number, number] {
  for (let s = 1; s < STOPS.length; s++) {
    const [p1, c1] = STOPS[s];
    const [p0, c0] = STOPS[s - 1];
    if (v <= p1) {
      const f = (v - p0) / (p1 - p0);
      return [c0[0] + (c1[0] - c0[0]) * f, c0[1] + (c1[1] - c0[1]) * f, c0[2] + (c1[2] - c0[2]) * f];
    }
  }
  return STOPS[STOPS.length - 1][1];
}
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function FeelingDots({ value, morph = false, onMorphDone }: { value: number; morph?: boolean; onMorphDone?: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const valueRef = useRef(value);
  const morphRef = useRef(morph);
  const doneRef = useRef(onMorphDone);
  valueRef.current = value;
  morphRef.current = morph;
  doneRef.current = onMorphDone;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const last = new Float32Array(N * 7); // x, y, size, r, g, b, a
    let vs = valueRef.current; // eased value
    let rot = 0;
    let t = 0;
    let it = 0; // since arrival
    let mt = -1; // morph clock
    let finished = false;
    let raf = 0;
    let lastT = performance.now();

    const drawLive = (dt: number) => {
      const step = reduce ? 0 : dt; // reduced motion: shape still follows the slider, nothing drifts
      t += step;
      it += step;
      vs += (valueRef.current - vs) * Math.min(1, dt * 4); // shape follows the slider smoothly
      rot += step * (0.05 + 0.08 * vs);
      const breath = 0.5 - 0.5 * Math.cos((t / BREATH) * Math.PI * 2);
      const spread = 0.8 + 0.32 * vs; // tight ↔ open
      const twist = (vs - 0.5) * 1.6; // arms curl in ↔ unfurl
      const unrest = Math.max(0, 1 - vs * 1.4); // only the unpleasant side trembles
      const wave = ((t / BREATH) % 1) * 1.25; // ripple position, centre → edge
      const base = colorAt(vs);

      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i++) {
        const ti = i / N;
        const bloom = reduce ? 1 : ease(Math.min(1, Math.max(0, (it - ti * 0.5) / 0.7)));
        const ripple = 7 * Math.exp(-((ti - wave) ** 2) / 0.006);
        const r =
          ((12 + ti * 155) * spread * (1 + (0.025 + 0.045 * vs) * breath) + ripple + unrest * 4 * Math.sin(t * 2.6 + i * 1.7)) * bloom;
        const a = i * GOLD + rot + twist * ti * 2.2 + unrest * 0.12 * Math.sin(t * 3.1 + i);
        const x = CX + r * Math.cos(a);
        const y = CY + r * Math.sin(a);
        const size = (1.5 + ti * 5) * (0.88 + 0.12 * breath) * (0.6 + 0.4 * bloom);
        const tw = 0.72 + 0.28 * Math.sin(t * 1.8 + i * 0.9);
        const alpha = (0.18 + Math.sin(ti * Math.PI) * 0.72) * tw * bloom;
        // outer dots a touch lighter
        const lift = ti * 0.12;
        const cr = base[0] + (255 - base[0]) * lift, cg = base[1] + (255 - base[1]) * lift, cb = base[2] + (255 - base[2]) * lift;
        const o = i * 7;
        last[o] = x; last[o + 1] = y; last[o + 2] = size; last[o + 3] = cr; last[o + 4] = cg; last[o + 5] = cb; last[o + 6] = alpha;
        ctx.fillStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Complete: dots keep their spiral order and settle into a filled disc where
    // the next screen's first bubble sits, taking on its colour.
    const drawMorph = (dt: number) => {
      mt += dt;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i++) {
        const ti = i / N;
        const k = ease(Math.min(1, Math.max(0, (mt - ti * 0.28) / 0.85)));
        const o = i * 7;
        const u = Math.sqrt((i + 0.5) / N) * 0.94;
        const ta = i * GOLD + rot;
        const cu = Math.cos(ta), su = Math.sin(ta);
        // disc → square (elliptical grid map), half-way, so it reads as the squircle
        const sqx = Math.max(-1, Math.min(1, 0.5 * Math.sqrt(Math.max(0, 2 + u * u * (cu * cu - su * su) + 2 * Math.SQRT2 * u * cu)) - 0.5 * Math.sqrt(Math.max(0, 2 + u * u * (cu * cu - su * su) - 2 * Math.SQRT2 * u * cu))));
        const sqy = Math.max(-1, Math.min(1, 0.5 * Math.sqrt(Math.max(0, 2 - u * u * (cu * cu - su * su) + 2 * Math.SQRT2 * u * su)) - 0.5 * Math.sqrt(Math.max(0, 2 - u * u * (cu * cu - su * su) - 2 * Math.SQRT2 * u * su))));
        const tx = BUBBLE.cx + BUBBLE.r * (u * cu * 0.45 + sqx * 0.55);
        const ty = BUBBLE.cy + BUBBLE.r * (u * su * 0.45 + sqy * 0.55);
        const sx = last[o], sy = last[o + 1];
        const dx = tx - sx, dy = ty - sy, len = Math.hypot(dx, dy) || 1;
        const arc = Math.sin(Math.PI * k) * Math.min(50, len * 0.25) * (i % 2 ? 1 : -1);
        const x = sx + dx * k + (-dy / len) * arc;
        const y = sy + dy * k + (dx / len) * arc;
        const ck = k * k;
        const size = last[o + 2] + (13.5 - last[o + 2]) * ck; // grow until the disc is solid
        const cr = last[o + 3] + (BUBBLE.rgb[0] - last[o + 3]) * ck;
        const cg = last[o + 4] + (BUBBLE.rgb[1] - last[o + 4]) * ck;
        const cb = last[o + 5] + (BUBBLE.rgb[2] - last[o + 5]) * ck;
        const a = Math.max(last[o + 6], 0.5) + (1 - Math.max(last[o + 6], 0.5)) * ck;
        ctx.fillStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      // in the last moment, fill the gaps so it hands off as one solid shape
      const fill = Math.max(0, (mt - 0.95) / 0.25);
      if (fill > 0) {
        ctx.fillStyle = `rgba(${BUBBLE.rgb.join(",")},${Math.min(1, fill).toFixed(3)})`;
        ctx.beginPath();
        ctx.roundRect(BUBBLE.cx - BUBBLE.half, BUBBLE.cy - BUBBLE.half, BUBBLE.half * 2, BUBBLE.half * 2, BUBBLE.corner);
        ctx.fill();
      }
      if (mt >= MORPH_T && !finished) {
        finished = true;
        doneRef.current?.();
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      if (morphRef.current) {
        if (reduce) {
          if (!finished) { finished = true; doneRef.current?.(); }
          return;
        }
        if (mt < 0) mt = 0;
        drawMorph(dt);
      } else drawLive(dt);
      if (!(morphRef.current && finished)) raf = requestAnimationFrame(frame);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      lastT = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    document.addEventListener("visibilitychange", onVis);
    start();
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (morph && window.matchMedia("(prefers-reduced-motion: reduce)").matches) onMorphDone?.();
  }, [morph, onMorphDone]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ width: W, height: H }} />;
}
