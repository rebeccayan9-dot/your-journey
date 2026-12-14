import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

// Single-choice steps: a tap is the answer. Show the choice for a beat, then
// move on. Further taps are ignored once a choice is made.
export function useAutoAdvance(onNext: () => void, delay = 520) {
  const [selected, setSelected] = useState<string | null>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const pick = (id: string) => {
    if (selected) return;
    setSelected(id);
    timer.current = window.setTimeout(onNext, delay);
  };
  return { selected, pick };
}

export function GoBackButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="btn btn-secondary flex-1"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M8.5 3L4.5 7L8.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>Go back</span>
    </motion.button>
  );
}
