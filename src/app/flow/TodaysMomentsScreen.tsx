import { motion } from "motion/react";
import imgImage23 from "figma:asset/96266b93f770678fb7725323838365964f27570f.png";
import { WarmHeader } from "./WarmHeader";

interface TodaysMomentsScreenProps {
  onNavigate: (screen: string) => void;
}

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const PROMPTS = [
  { label: "A smell that make you unforgettable", color: "#F1C2BC" },
  { label: "A scent that excited you", color: "#F0B98F" },
  { label: "Walking through a full-memory place", color: "#D9E3BE" },
];

export function TodaysMomentsScreen({ onNavigate }: TodaysMomentsScreenProps) {
  return (
    <div className="relative w-full h-full bg-paper flex flex-col overflow-hidden">
      <WarmHeader />

      <div className="relative flex-1 overflow-y-auto pb-[82px] pt-[120px] px-[14px]">
        {/* Title */}
        <div className="flex flex-col gap-[10px] mb-8">
          <div className="flex flex-col gap-[8px]">
            <h1 className="t-display m-0">Today’s moments</h1>
            <p className="t-label">Small rituals for your memory</p>
          </div>
          <div className="flex items-center justify-between font-ui text-[14px] text-ink">
            <div className="flex items-center gap-[12px]" aria-label="This week">
              {DAYS.map((d, i) =>
                i === 5 ? (
                  <div key={i} className="relative w-[24px] h-[24px] flex items-center justify-center" aria-current="date">
                    <div className="absolute inset-0 bg-honey rounded-full" />
                    <p className="relative z-10 font-medium text-white">{d}</p>
                  </div>
                ) : (
                  <p key={i} className={i === 3 ? "underline underline-offset-4" : undefined}>{d}</p>
                ),
              )}
            </div>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => onNavigate("allMoments")} className="text-ink-2 underline underline-offset-4">
              All Moments
            </motion.button>
          </div>
        </div>

        {/* Floating bubbles over a soft image */}
        <div className="relative h-[380px] w-full mt-[-20px]">

          <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="absolute left-[16px] top-[20px] flex flex-col items-center justify-center w-[143px] h-[143px]">
            <div className="absolute inset-0 rounded-full bg-mem-apricot" />
            <p className="relative t-voice-sm z-10">Floral</p>
            <p className="relative t-label z-10 mt-[2px]" style={{ color: "var(--ink-2)" }}>@Y Cafe</p>
          </motion.div>

          <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="absolute left-[160px] top-[240px] flex flex-col items-center justify-center w-[143px] h-[143px]">
            <div className="absolute inset-0 rounded-full bg-mem-fog" />
            <p className="relative t-voice-sm z-10">Earthy</p>
            <p className="relative t-label z-10 mt-[2px]" style={{ color: "var(--ink-2)" }}>@ 1 Beach</p>
          </motion.div>

          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="absolute right-[40px] top-[100px] flex flex-col items-center justify-center w-[80px] h-[80px]">
            <div className="absolute inset-0 rounded-full bg-mem-sage" />
            <p className="relative t-caption z-10" style={{ color: "var(--ink-2)" }}>Earthy</p>
          </motion.div>
        </div>
      </div>

      {/* Bottom prompt card */}
      <div className="absolute bottom-[74px] left-0 right-0 bg-card pt-[28px] pb-[24px] px-[14px] rounded-t-[22px] shadow-[0_-0.5px_0_var(--line-strong),0_-8px_24px_rgba(44,31,20,0.05)] z-20">
        <div className="flex flex-col gap-[8px] mb-[20px] px-[14px]">
          <p className="t-label">Do you remember..?</p>
          <p className="t-title">A smell from your collection is waiting.</p>
        </div>

        <div className="flex flex-col gap-[8px]">
          {PROMPTS.map((item, i) => (
            <div key={i}>
              <motion.button
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate("closeEyes")}
                className="w-full h-[58px] flex items-center gap-[12px] px-[16px] rounded-[16px] bg-paper"
              >
                <div className="size-[8px] rounded-full shrink-0" style={{ background: item.color }} />
                <p className="font-ui font-medium text-[14px] text-ink flex-1 text-left">{item.label}</p>
                <svg width="6" height="10" viewBox="0 0 5.5 9.5" fill="none" className="opacity-40 shrink-0">
                  <path d="M0.75 0.75L4.75 4.75L0.75 8.75" stroke="#9C8878" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.button>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
