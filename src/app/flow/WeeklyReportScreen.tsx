import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface WeeklyReportScreenProps {
  onComplete: () => void;
  onClose: () => void;
}

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? "20%" : "-20%", opacity: 0, scale: 0.95, filter: "blur(4px)" }),
  center: { x: 0, opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: (dir: number) => ({ x: dir < 0 ? "20%" : "-20%", opacity: 0, scale: 0.95, filter: "blur(4px)" }),
};

const h2 = "t-title text-center";

export function WeeklyReportScreen({ onComplete, onClose }: WeeklyReportScreenProps) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);

  const nextStep = () => {
    if (step < 4) {
      setDirection(1);
      setStep(step + 1);
    } else onComplete();
  };
  const prevStep = () => {
    if (step > 1) {
      setDirection(-1);
      setStep(step - 1);
    } else onClose();
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-paper">
      <div className="absolute top-[32px] left-0 right-0 px-[32px] flex items-center justify-between z-50">
        <button type="button" onClick={prevStep} className="bg-transparent border-0 p-0 cursor-pointer t-caption font-medium">
          ← back
        </button>
        <div className="flex gap-[4px] items-center" aria-label={`Step ${step} of 4`}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={`rounded-full transition-all duration-300 ${i === step ? "w-[16px] h-[4px] bg-ink" : "w-[4px] h-[4px] bg-ink-4"}`} />
          ))}
        </div>
      </div>

      <AnimatePresence mode="popLayout" custom={direction}>
        <motion.div
          key={step}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "spring", stiffness: 260, damping: 25 }}
          className="absolute inset-0 flex flex-col pt-[120px] px-[28px]"
        >
          {step === 1 && (
            <div className="flex flex-col items-center h-full">
              <h2 className={`${h2} max-w-[240px] mt-[40px]`}>
                You spent time with <span className="text-ink-3">5 memories</span>.
              </h2>
              <div className="flex-1 flex items-center justify-center">
                <motion.span
                  className="font-voice text-[260px] leading-none pb-[40px]"
                  initial={{ y: 150, opacity: 0, scale: 0.8 }}
                  animate={{ y: -30, opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
                  style={{ color: "var(--honey)" }}
                >
                  5
                </motion.span>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col items-center h-full">
              <h2 className={`${h2} max-w-[300px] mt-[40px] leading-[36px]`}>
                You returned to <span className="text-ink-3">aquatic twice</span>, once in the morning, once late at night. The two visits felt different to you.
              </h2>
              <div className="flex-1 flex flex-col items-center justify-center gap-[40px]">
                <motion.div initial={{ scale: 0, opacity: 0, y: 50 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}>
                  <motion.div animate={{ y: [-8, 8, -8] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="w-[40px] h-[40px] rounded-full bg-mem-fog" />
                </motion.div>
                <motion.div initial={{ scale: 0, opacity: 0, y: 50 }} animate={{ scale: 0.9, opacity: 0.8, y: 0 }} transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.5 }}>
                  <motion.div animate={{ y: [-6, 6, -6] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="w-[40px] h-[40px] rounded-full bg-mem-fog" />
                </motion.div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center h-full">
              <p className="t-label mt-[40px] mb-[12px]">Something new</p>
              <p className={`${h2} max-w-[260px] mb-[60px]`}>
                A <span className="text-ink-3">city</span> you visited last month.
              </p>
              <motion.div
                initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.3 }}
                className="w-[200px] h-[200px] rounded-full bg-mem-honey flex items-center justify-center mb-[60px]"
              >
                <motion.div animate={{ scale: [1, 1.05, 1], rotate: [0, 1, -1, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <span className="t-voice">New York</span>
                </motion.div>
              </motion.div>
              <p className={`${h2} max-w-[240px]`}>You said you weren't ready to forget it yet.</p>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col items-center h-full">
              <h2 className={`${h2} max-w-[240px] mt-[40px] leading-[36px]`}>Your collection now has 41 memories.</h2>
              <div className="flex-1 flex items-center justify-center relative w-full">
                <span className="font-voice text-[170px] leading-none" style={{ color: "var(--honey)" }}>41</span>
                <div className="absolute bottom-[-100px] w-full flex items-end justify-center opacity-80 pointer-events-none">
                  <div className="w-[80px] h-[80px] rounded-full bg-mem-sage absolute left-[-20px]" />
                  <div className="w-[50px] h-[50px] rounded-full bg-mem-apricot absolute left-[40px] bottom-[10px]" />
                  <div className="w-[70px] h-[70px] rounded-full bg-mem-fog absolute left-[80px]" />
                  <div className="w-[60px] h-[60px] rounded-full bg-mem-rose absolute right-[120px]" />
                  <div className="w-[75px] h-[75px] rounded-full bg-mem-lilac absolute right-[80px]" />
                  <div className="w-[45px] h-[45px] rounded-full bg-mem-honey absolute right-[45px] bottom-[15px]" />
                  <div className="w-[65px] h-[65px] rounded-full bg-mem-blush absolute right-[10px]" />
                  <div className="w-[90px] h-[90px] rounded-full bg-mem-sage absolute right-[-40px]" />
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-[40px] left-[28px] right-[28px] z-50">
        <button type="button" onClick={nextStep} className="btn btn-primary w-full border-0 cursor-pointer active:scale-[0.97] transition-transform">
          {step === 4 ? "Back" : "Continue"}
        </button>
      </div>
    </div>
  );
}
