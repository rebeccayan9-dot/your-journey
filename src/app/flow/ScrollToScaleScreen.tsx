import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";

const bubbles = [
  {
    id: "feeling",
    color: "#F0B98F",
    borderRadius: 124,
    content: [
      { type: "label" as const, text: "It was a .." },
      { type: "title" as const, text: "Pleasant Moment" },
      { type: "label" as const, text: "Now you feel" },
      { type: "title" as const, text: "Very Pleasant" },
    ],
  },
  {
    id: "scent",
    color: "#D9E3BE",
    borderRadius: 120,
    content: [
      { type: "label" as const, text: "The memory was" },
      { type: "title" as const, text: "Osmanthus smell" },
      { type: "label" as const, text: "In your grandma's backyard" },
    ],
  },
  {
    id: "person",
    color: "#F1C2BC",
    borderRadius: 160,
    content: [
      { type: "label" as const, text: "It was with" },
      { type: "title" as const, text: "Someone you love" },
    ],
  },
  {
    id: "time",
    color: "#CBD3E2",
    borderRadius: 122,
    content: [
      { type: "label" as const, text: "It was a memory from" },
      { type: "title" as const, text: "August 2025" },
    ],
  },
];

const BUBBLE_SIZE = 321;
const GAP = 20;
const STEP = BUBBLE_SIZE + GAP;
const SWIPE_THRESHOLD = 50;

interface ScrollToScaleScreenProps {
  onSave: () => void;
  onClose: () => void;
  /** arriving from the feeling spiral: the first bubble is already in place */
  enter?: boolean;
}


export function ScrollToScaleScreen({ onSave, onClose, enter = false }: ScrollToScaleScreenProps) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(!enter);
  useEffect(() => {
    if (!enter) return;
    const id = window.setTimeout(() => setReady(true), 420);
    return () => window.clearTimeout(id);
  }, [enter]);
  const appear = (delay: number) => (enter ? { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.55, ease: "easeOut" as const } } : {});
  const [containerWidth, setContainerWidth] = useState(390);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) setContainerWidth(containerRef.current.offsetWidth);
  }, []);

  const go = (next: number) => {
    if (next < 0 || next >= bubbles.length) return;
    setIndex(next);
  };

  const lastDrag = useRef(0);
  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    lastDrag.current = Date.now();
    const { x } = info.offset;
    const { x: vx } = info.velocity;
    if (x < -SWIPE_THRESHOLD || vx < -300) go(index + 1);
    else if (x > SWIPE_THRESHOLD || vx > 300) go(index - 1);
  };

  const trackX = -index * STEP + (containerWidth - BUBBLE_SIZE) / 2;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col outline-none"
      style={{ background: "#F7F2EA" }}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <motion.div {...appear(0.5)} className="absolute top-[133px] left-0 right-0 z-10 px-[14px] pointer-events-none flex flex-col gap-[4px]">
        <p className="t-label">This memory has been here all along</p>
        <h1 className="t-display" style={{ margin: 0 }}>You just found it again.</h1>
      </motion.div>

      <div className="shrink-0" style={{ height: 199 }} />

      {/* Peek carousel */}
      <div className="flex-1 relative z-10 overflow-hidden" style={{ paddingBottom: 110 }} ref={containerRef}>
        <motion.div
          drag="x"
          dragConstraints={{ left: -(bubbles.length - 1) * STEP, right: 0 }}
          dragElastic={0.12}
          onDragEnd={handleDragEnd}
          animate={{ x: trackX }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          style={{ display: "flex", gap: GAP, position: "absolute", top: "50%", left: 0, translateY: "-50%", cursor: "grab", userSelect: "none" }}
          whileTap={{ cursor: "grabbing" }}
        >
          {bubbles.map((b, i) => (
            <div
              key={b.id}
              aria-hidden={i !== index}
              onClick={() => {
                if (i !== index && Date.now() - lastDrag.current > 80) go(i); // tap a peeking bubble to bring it in
              }}
              style={{
                cursor: i === index ? "grab" : "pointer",
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                borderRadius: b.borderRadius,
                background: b.color,
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
                opacity: i === index ? 1 : ready ? 0.45 : 0,
                transform: i === index ? "scale(1)" : "scale(0.92)",
                transition: "opacity 0.35s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {b.content.map((line, li) => (
                <motion.p
                  initial={enter ? { opacity: 0, y: 4 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: enter ? 0.25 + li * 0.08 : 0, duration: 0.45 }}
                  key={li}
                  style={{
                    fontFamily: line.type === "title" ? "var(--font-voice)" : "var(--font-ui)",
                    fontSize: line.type === "title" ? 30 : 10,
                    lineHeight: line.type === "title" ? "37.5px" : "13.9px",
                    letterSpacing: line.type === "label" ? "1px" : undefined,
                    textTransform: line.type === "label" ? "uppercase" : undefined,
                    marginTop: line.type === "label" && li > 0 ? 10 : 0,
                    color: line.type === "title" ? "var(--ink)" : "var(--ink-2)",
                    textAlign: "center",
                    width: 232,
                    marginBottom: 0,
                    pointerEvents: "none",
                  }}
                >
                  {line.text}
                </motion.p>
              ))}
            </div>
          ))}
        </motion.div>

        {/* Edge tap zones: tap left/right of the bubble to move */}
        {index > 0 && (
          <button type="button" aria-label="Previous part" onClick={() => go(index - 1)} className="absolute left-0 top-[10%] bottom-[150px] w-[44px] z-20 bg-transparent border-0 cursor-pointer" />
        )}
        {index < bubbles.length - 1 && (
          <button type="button" aria-label="Next part" onClick={() => go(index + 1)} className="absolute right-0 top-[10%] bottom-[150px] w-[44px] z-20 bg-transparent border-0 cursor-pointer" />
        )}

        {/* Dot indicators */}
        <motion.div {...appear(0.7)} className="absolute bottom-[112px] left-0 right-0 flex gap-[7px] items-center justify-center z-40">
          {bubbles.map((b, i) => (
            <motion.button
              key={b.id}
              onClick={() => go(i)}
              aria-label={`Show part ${i + 1} of ${bubbles.length}`}
              aria-current={i === index}
              animate={{ width: i === index ? 22 : 7, opacity: i === index ? 1 : 0.35 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              style={{ height: 7, borderRadius: 100, background: "#2C1F14", border: "none", padding: 0, cursor: "pointer" }}
            />
          ))}
        </motion.div>
      </div>

      {/* Bottom buttons */}
      <motion.div
        {...appear(0.8)}
        className="absolute bottom-0 left-0 right-0 z-30"
        style={{ height: 107, background: "linear-gradient(to bottom, rgba(247,242,234,0) 0%, var(--paper) 45%)", display: "flex", alignItems: "flex-end", paddingBottom: 28, paddingLeft: 29, paddingRight: 29, gap: 10 }}
      >
        <motion.button whileTap={{ scale: 0.96 }} onClick={onSave} className="btn btn-primary flex-1 border-0 cursor-pointer">Save this moment</motion.button>
        <motion.button whileTap={{ scale: 0.96 }} onClick={onClose} className="btn btn-secondary flex-1 border-0 cursor-pointer">Let it go</motion.button>
      </motion.div>
    </div>
  );
}
