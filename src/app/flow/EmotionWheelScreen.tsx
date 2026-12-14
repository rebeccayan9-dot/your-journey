import { NoteButton } from "./NoteButton";
import { motion } from "motion/react";
import { useState, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

const emotions = [
  { label: "Comforting", angle: 0 },
  { label: "Melancholy", angle: 36 },
  { label: "Nostalgic", angle: 72 },
  { label: "Sensual", angle: 108 },
  { label: "Joyful", angle: 144 },
  { label: "Peaceful", angle: 180 },
  { label: "Mysterious", angle: 216 },
  { label: "Energizing", angle: 252 },
  { label: "Romantic", angle: 288 },
  { label: "Grounding", angle: 324 },
];

const intensityLabels = ["Faint", "Familiar", "Vivid"];

interface EmotionWheelScreenProps {
  onNext: () => void;
  onClose: () => void;
  step: number;
}

function polarToXY(angleDeg: number, radius: number) {
  const rad = (angleDeg - 90) * (Math.PI / 180);
  return { x: radius * Math.cos(rad), y: radius * Math.sin(rad) };
}

export function StepDots({ active }: { active: number }) {
  return (
    <div className="flex gap-[5px] items-center" aria-label={`Step ${active + 1} of 4`}>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-full"
          style={{ width: i === active ? 18 : 5, height: 5, background: i === active ? "var(--ink)" : "var(--ink-4)" }}
        />
      ))}
    </div>
  );
}

export function EmotionWheelScreen({ onNext, onClose }: EmotionWheelScreenProps) {
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [intensity, setIntensity] = useState(1); // 0=faint, 1=familiar, 2=vivid
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);

  const intensityText = intensityLabels[intensity];

  // Arriving from "Close your eyes": the dot grid is already in place (the dots
  // flew here), so the rest of the screen builds itself on top of it.
  const popped = useNavigationType() === "POP";
  const enter = !popped && !!(useLocation().state as { morph?: boolean } | null)?.morph;
  const appear = (delay: number, y = 6) =>
    enter ? { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.5, ease: "easeOut" as const } } : {};
  const centerX = 201;
  const centerY = 201;
  const radii = [166, 114, 62];

  // Bands match the rings: Faint (inner) / Familiar / Vivid (outer).
  const SNAP = [0, 88, 140];
  const bandFor = (dist: number) => (dist < 55 ? 0 : dist < 110 ? 1 : 2);
  const [dragging, setDragging] = useState(false);
  const grabOffset = useRef({ x: 0, y: 0 });

  // Pointer position in the wheel's own (unscaled) coordinates, from its centre.
  const local = (e: React.PointerEvent) => {
    const el = containerRef.current!;
    const rect = el.getBoundingClientRect();
    const scale = rect.width / el.offsetWidth || 1; // the phone may be scaled to fit the window
    return { x: (e.clientX - (rect.left + rect.width / 2)) / scale, y: (e.clientY - (rect.top + rect.height / 2)) / scale };
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!containerRef.current) return;
    isDraggingRef.current = true;
    setDragging(true);
    dragRef.current?.setPointerCapture(e.pointerId);
    const p = local(e);
    grabOffset.current = { x: p.x - dragPos.x, y: p.y - dragPos.y }; // no jump when grabbed off-centre
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !containerRef.current) return;
    const p = local(e);
    const dx = p.x - grabOffset.current.x;
    const dy = p.y - grabOffset.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const clamped = Math.min(dist, 140);
    const angle = Math.atan2(dy, dx);
    setDragPos({ x: Math.cos(angle) * clamped, y: Math.sin(angle) * clamped });
    setIntensity(bandFor(dist));
  };

  // On release the knob settles onto the middle of its ring.
  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setDragging(false);
    setDragPos((pos) => {
      const dist = Math.hypot(pos.x, pos.y);
      const target = SNAP[bandFor(dist)];
      if (target === 0 || dist === 0) return { x: 0, y: 0 };
      return { x: (pos.x / dist) * target, y: (pos.y / dist) * target };
    });
  };

  const nudge = (e: React.KeyboardEvent) => {
    const next = e.key === "ArrowUp" || e.key === "ArrowRight" ? Math.min(2, intensity + 1) : e.key === "ArrowDown" || e.key === "ArrowLeft" ? Math.max(0, intensity - 1) : null;
    if (next === null) return;
    e.preventDefault();
    setIntensity(next);
    setDragPos({ x: 0, y: -SNAP[next] });
  };

  return (
    <div className="relative w-full h-full bg-paper overflow-hidden">
      <motion.div {...appear(1.05, 0)} className="absolute top-[32px] left-0 right-0 px-[32px] flex items-center justify-between z-20">
        <motion.button whileTap={{ scale: 0.85 }} onClick={onClose} className="t-caption font-medium">
          ← close
        </motion.button>
        <StepDots active={0} />
      </motion.div>

      <motion.div {...appear(0.8)} className="absolute top-[75px] left-0 right-0 flex flex-col items-center text-center px-[24px] z-10">
        <p className="t-title">What does it bring up?</p>
        <p className="t-label mt-[6px]">Don't think. Just notice.</p>
      </motion.div>

      {/* Emotion Wheel */}
      <div
        ref={containerRef}
        className="absolute flex items-center justify-center"
        style={{ left: 0, right: 0, top: 140, height: 450, touchAction: "none" }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div className="relative" style={{ width: 402, height: 402 }}>
          <svg className="absolute inset-0 w-full h-full" fill="none" viewBox="0 0 402 402">
            <defs>
              <pattern id="dotMatrix" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="9" cy="9" r="1.5" fill="#2C1F14" fillOpacity="0.18" />
              </pattern>
              <clipPath id="wheelClip">
                <circle cx="201" cy="201" r="195" />
              </clipPath>
            </defs>
            <rect x="0" y="0" width="402" height="402" fill="url(#dotMatrix)" clipPath="url(#wheelClip)" />
            {radii.map((r, i) => (
              <motion.circle
                key={i}
                cx="201"
                cy="201"
                r={r}
                stroke="#2C1F14"
                strokeOpacity="0.13"
                transform="rotate(-90 201 201)"
                initial={enter ? { pathLength: 0 } : false}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.05 + (2 - i) * 0.14, duration: 0.8, ease: "easeInOut" }}
              />
            ))}
          </svg>

          {emotions.map((e, i) => {
            const dist = 185;
            const pos = polarToXY(e.angle, dist);
            const isSelected = selectedEmotion === e.label;
            return (
              <motion.button
                key={e.label}
                whileTap={{ scale: 0.9 }}
                initial={enter ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 + i * 0.04, duration: 0.45 }}
                onClick={() => setSelectedEmotion(isSelected ? null : e.label)}
                aria-pressed={isSelected}
                className="absolute flex items-center justify-center"
                style={{ left: centerX + pos.x - 45, top: centerY + pos.y - 12, width: 90, height: 24, rotate: e.angle, transformOrigin: "center center" }}
              >
                <p
                  className="font-ui text-[12px] text-center"
                  style={{ color: isSelected ? "var(--ink)" : "var(--ink-3)", fontWeight: isSelected ? 500 : 400, transform: `translateY(${dist - 195}px)` }}
                >
                  {e.label}
                </p>
              </motion.button>
            );
          })}

          <motion.div {...appear(0.62, 4)} className="absolute" style={{ left: 0, right: 0, top: centerY - 140, display: "flex", justifyContent: "center" }}>
            <p className="t-label text-center">Vivid</p>
          </motion.div>
          <motion.div {...appear(0.5, 4)} className="absolute" style={{ left: 0, right: 0, top: centerY - 90, display: "flex", justifyContent: "center" }}>
            <p className="t-label text-center">Familiar</p>
          </motion.div>
          <motion.div {...appear(0.38, 4)} className="absolute" style={{ left: 0, right: 0, top: centerY - 40, display: "flex", justifyContent: "center" }}>
            <p className="t-label text-center">Faint</p>
          </motion.div>

          {/* Center draggable element */}
          <motion.div
            ref={dragRef}
            className="absolute flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
            style={{ width: 110, height: 110, borderRadius: "50%", background: "#fff", boxShadow: "0 6px 22px rgba(120,80,40,0.14)", touchAction: "none" }}
            initial={enter ? { opacity: 0, scale: 0.4, left: centerX - 55, top: centerY - 55 } : false}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 1.08 }}
            animate={{ left: centerX - 55 + dragPos.x, top: centerY - 55 + dragPos.y, opacity: 1, scale: 1 }}
            transition={
              dragging
                ? { duration: 0 }
                : { type: "spring", stiffness: 420, damping: 28, opacity: { delay: enter ? 0.3 : 0, duration: 0.4 }, scale: { delay: enter ? 0.3 : 0, type: "spring", stiffness: 260, damping: 18 } }
            }
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={nudge}
            tabIndex={0}
            role="slider"
            aria-label="Intensity"
            aria-valuemin={0}
            aria-valuemax={2}
            aria-valuenow={intensity}
            aria-valuetext={intensityText}
          >
            <p className="t-caption font-medium text-center select-none" style={{ color: "var(--ink)" }}>{intensityText}</p>
          </motion.div>
        </div>
      </div>

      {selectedEmotion && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute text-center" style={{ bottom: 110, left: 0, right: 0 }}>
          <p className="t-voice-sm">{selectedEmotion}</p>
        </motion.div>
      )}

      <motion.div {...appear(1.0, 10)} className="absolute bottom-[36px] left-0 right-0 px-[24px] flex gap-[10px]">
        <motion.button whileTap={{ scale: 0.96 }} onClick={onNext} className="btn btn-primary flex-1">
          <span>Next</span>
        </motion.button>
        <NoteButton prompt="Name the feeling." />
      </motion.div>
    </div>
  );
}
