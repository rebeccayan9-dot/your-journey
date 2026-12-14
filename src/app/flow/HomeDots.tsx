import { useEffect, useRef } from "react";
import { HOME, N, homeDot } from "./dotSphere";

// The dotted sphere inside the Home "Capture" orb: white dots on the warm glow,
// turning slowly. Reports its spin so the next screen can pick up every dot
// exactly where it is.
const SIZE = 227; // the orb's inner circle
const OX = HOME.cx - SIZE / 2; // canvas origin in phone coordinates
const OY = HOME.cy - SIZE / 2;

export function HomeDots({ rotRef }: { rotRef: React.MutableRefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.scale(dpr, dpr);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastT = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      if (!reduce) rotRef.current += dt * HOME.spin;
      ctx.clearRect(0, 0, SIZE, SIZE);
      for (let i = 0; i < N; i++) {
        const d = homeDot(i, rotRef.current);
        if (d.a <= 0.01) continue;
        ctx.fillStyle = `rgba(220,143,85,${d.a.toFixed(3)})`; // warm dots on the white orb
        ctx.beginPath();
        ctx.arc(d.x - OX, d.y - OY, d.size, 0, Math.PI * 2);
        ctx.fill();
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
    if (reduce) draw(performance.now());
    else start();
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [rotRef]);

  return <canvas ref={ref} aria-hidden="true" className="absolute" style={{ left: -1, top: -1, width: SIZE, height: SIZE }} />;
}
