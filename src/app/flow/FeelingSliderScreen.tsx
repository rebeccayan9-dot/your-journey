import { NoteButton } from "./NoteButton";
import { motion } from "motion/react";
import { useState, useRef } from "react";
import { StepDots } from "./EmotionWheelScreen";
import { FeelingDots } from "./FeelingDots";

const feelingLabels = ["Very Unpleasant", "Unpleasant", "Slightly Unpleasant", "Neutral", "Slightly Pleasant", "Pleasant", "Very Pleasant"];



interface FeelingSliderScreenProps {
  onComplete: () => void;
  onClose: () => void;
}

export function FeelingSliderScreen({ onComplete, onClose }: FeelingSliderScreenProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [sliderValue, setSliderValue] = useState(0.5);
  const [isDragging, setIsDragging] = useState(false);

  const feelingIndex = Math.round(sliderValue * (feelingLabels.length - 1));
  const feelingText = feelingLabels[feelingIndex];

  const updateValue = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    setSliderValue(Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    sliderRef.current?.setPointerCapture(e.pointerId);
    updateValue(e.clientX);
  };
  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDragging) updateValue(e.clientX);
  };
  // Release settles on the nearest of the seven feelings.
  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setSliderValue((v) => Math.round(v * (feelingLabels.length - 1)) / (feelingLabels.length - 1));
  };
  const handleKey = (e: React.KeyboardEvent) => {
    const step = 1 / (feelingLabels.length - 1);
    if (e.key === "ArrowRight" || e.key === "ArrowUp") setSliderValue((v) => Math.min(1, Math.round(v / step) * step + step));
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") setSliderValue((v) => Math.max(0, Math.round(v / step) * step - step));
  };

  // Complete: words step aside, the spiral gathers into the next screen's first
  // bubble, then we switch screens without a slide.
  const [morphing, setMorphing] = useState(false);
  const show = (delay: number) => ({
    initial: { opacity: 0, y: 6 },
    animate: morphing ? { opacity: 0, y: 0, transition: { duration: 0.25 } } : { opacity: 1, y: 0, transition: { delay, duration: 0.5, ease: "easeOut" as const } },
  });

  return (
    <div className="relative w-full h-full bg-paper overflow-hidden">
      {/* the next screen's paper colour comes up under the gathering dots */}
      <motion.div className="absolute inset-0 bg-paper pointer-events-none" initial={false} animate={{ opacity: morphing ? 1 : 0 }} transition={{ duration: 0.5, ease: "easeOut" }} />
      <FeelingDots value={sliderValue} morph={morphing} onMorphDone={onComplete} />
      <motion.div {...show(0.2)} className="absolute top-[32px] left-0 right-0 px-[32px] flex items-center justify-between z-20">
        <motion.button whileTap={{ scale: 0.85 }} onClick={onClose} className="t-caption font-medium">
          ← close
        </motion.button>
        <StepDots active={3} />
      </motion.div>

      <motion.div {...show(0.45)} className="absolute left-0 right-0 flex flex-col items-center text-center z-10" style={{ top: 425 }}>
        <p className="t-title">How do you feel about it?</p>
        <p className="t-label mt-[6px]">Let us know what makes you feel</p>
        <motion.p
          key={feelingText}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="t-voice mt-[10px]"
          aria-live="polite"
        >
          {feelingText}
        </motion.p>
      </motion.div>

      {/* Slider */}
      <motion.div {...show(0.6)} className="absolute left-[24px] right-[24px] z-10" style={{ top: 570 }}>
        <div
          ref={sliderRef}
          role="slider"
          tabIndex={0}
          aria-label="How do you feel about it"
          aria-valuemin={0}
          aria-valuemax={feelingLabels.length - 1}
          aria-valuenow={feelingIndex}
          aria-valuetext={feelingText}
          onKeyDown={handleKey}
          className="relative h-[55px] rounded-[100px] cursor-pointer select-none"
          style={{ background: "var(--paper-2)", touchAction: "none" }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerMove={handlePointerMove}
          onPointerCancel={handlePointerUp}
        >
          <div className="absolute left-0 top-0 h-full rounded-[100px]" style={{ transition: isDragging ? "none" : "width 380ms cubic-bezier(0.22, 1, 0.36, 1)", width: `${sliderValue * 100}%`, background: "var(--honey-soft)" }} />
          <motion.div
            className="absolute top-0 h-[55px] flex items-center"
            initial={false}
            animate={{ left: `calc(${sliderValue * 100}% - ${sliderValue * 55}px)` }}
            transition={isDragging ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
          >
            <motion.div
              className="rounded-full"
              style={{ width: 55, height: 55, background: "#fff", boxShadow: "0 2px 10px rgba(120,80,40,0.22)" }}
              animate={isDragging ? { scale: 1.12 } : { scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            />
          </motion.div>
        </div>
        <div className="flex items-center justify-between mt-3 px-1">
          <p className="t-label">Very unpleasant</p>
          <p className="t-label">Very pleasant</p>
        </div>
      </motion.div>

      <motion.div {...show(0.75)} className="absolute bottom-[36px] left-0 right-0 px-[24px] flex gap-[10px]">
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => setMorphing(true)} disabled={morphing} className="btn btn-primary flex-1">
          <span>Complete</span>
        </motion.button>
        <NoteButton prompt="Anything else you remember?" />
      </motion.div>
    </div>
  );
}
