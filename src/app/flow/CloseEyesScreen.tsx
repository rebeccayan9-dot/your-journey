import { useState } from "react";
import { motion } from "motion/react";
import { DotOrb } from "./DotOrb";

interface CloseEyesScreenProps {
  onNext: () => void;
  onBack: () => void;
  intro?: { rot: number };
}

export function CloseEyesScreen({ onNext, onBack, intro }: CloseEyesScreenProps) {
  // Continue: words and buttons step aside, then the sphere's dots fly into the
  // next screen's dot grid; when they land we switch screens without a slide.
  const [morphing, setMorphing] = useState(false);
  // From Home the words wait for the dots to form the sphere, then come in.
  const away = morphing
    ? { opacity: 0, transition: { duration: 0.3 } }
    : { opacity: 1, transition: { duration: 0.5, delay: intro ? 1.0 : 0 } };
  const startHidden = intro ? { opacity: 0 } : false;
  return (
    <div className="relative w-full h-full bg-paper overflow-hidden">
      {/* Top nav */}
      <motion.div initial={startHidden} animate={away} className="absolute top-[32px] left-0 right-0 flex items-center justify-between px-[32px] z-20">
        <motion.button
          whileTap={{ opacity: 0.6 }}
          onClick={onBack}
          className="t-caption font-medium"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          ← back
        </motion.button>
        <div className="w-[20px] h-[20px] flex items-center justify-center border border-ink rounded-full">
          <div className="w-[8px] h-[8px] rounded-full border border-ink" />
        </div>
      </motion.div>

      {/* Title */}
      <motion.div initial={startHidden} animate={away} className="absolute left-[24px] top-[120px] z-10">
        <p className="t-label mb-[6px]">Wait for the scent to release</p>
        <p className="t-display">Close your eyes</p>
      </motion.div>

      {/* Dot sphere — breathing, with scent drifting off it */}
      <div className="absolute inset-0">
        <DotOrb morph={morphing} onMorphDone={onNext} intro={intro} />
      </div>

      {/* Continue button */}
      <motion.div initial={startHidden} animate={away} className="absolute bottom-[36px] left-[24px] right-[24px]">
        <motion.button
          whileTap={{ scale: 0.96 }}
          whileHover={{ scale: 1.02 }}
          onClick={() => setMorphing(true)}
          disabled={morphing}
          className="btn btn-primary w-full"
        >
          <span>Continue</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
