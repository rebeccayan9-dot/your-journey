import { NoteButton } from "./NoteButton";
import { useAutoAdvance, GoBackButton } from "./autoAdvance";
import { motion } from "motion/react";
import { type ReactNode } from "react";
import { StepDots } from "./EmotionWheelScreen";

const ICON_PATHS: Record<string, { w: number; h: number; d: string }> = {
  "just-me": { w: 40, h: 40, d: "M20 1C22.59 1 25.07 2 26.89 3.78C28.72 5.56 29.75 7.98 29.75 10.5C29.75 13.02 28.72 15.44 26.89 17.22C25.07 18.999 22.59 20 20 20C17.41 20 14.93 18.999 13.11 17.22C11.28 15.44 10.25 13.02 10.25 10.5C10.25 7.98 11.28 5.56 13.11 3.78C14.93 2 17.41 1 20 1ZM20 24.75C30.77 24.75 39.5 29 39.5 34.25V39H0.5V34.25C0.5 29 9.23 24.75 20 24.75Z" },
  "someone-love": { w: 41, h: 41, d: "M26.09 27.4C21.06 27.4 11.18 29.79 11.18 34.76V38.44H41V34.76C41 29.79 31.12 27.4 26.09 27.4ZM26.09 23.72C28.07 23.72 29.96 22.94 31.36 21.56C32.76 20.18 33.55 18.31 33.55 16.36C33.55 14.41 32.76 12.54 31.36 11.16C29.96 9.78 28.07 9 26.09 9C24.11 9 22.22 9.78 20.82 11.16C19.42 12.54 18.64 14.41 18.64 16.36C18.64 18.31 19.42 20.18 20.82 21.56C22.22 22.94 24.11 23.72 26.09 23.72ZM7.45 29.24L6.34 28.32C2.61 24.82 0 22.61 0 19.85C0 17.65 1.86 15.81 4.1 15.81C5.4 15.81 6.71 16.36 7.45 17.28C8.2 16.36 9.5 15.81 10.81 15.81C13.05 15.81 14.91 17.46 14.91 19.85C14.91 22.61 12.3 24.82 8.57 28.32L7.45 29.24Z" },
  "someone-lost": { w: 41, h: 41, d: "M20.5 36.47L18.02 34.22C9.22 26.24 3.42 20.96 3.42 14.52C3.42 9.24 7.55 5.13 12.81 5.13C13.96 5.13 15.07 5.33 16.13 5.69L22.21 15.97L15.38 24.51L20.5 36.47ZM28.19 5.13C33.45 5.13 37.58 9.24 37.58 14.52C37.58 20.96 31.78 26.24 22.98 34.22L20.5 36.47L18.79 24.51L26.48 15.97L21.950 7.29C23.69 5.93 25.92 5.13 28.19 5.13Z" },
  "younger-self": { w: 43, h: 42, d: "M28.22 33.48C26.73 33.48 25.53 32.01 25.53 30.19C25.53 28.38 26.73 26.91 28.22 26.91C29.71 26.91 30.91 28.38 30.91 30.19C30.91 32.01 29.71 33.48 28.22 33.48ZM21.5 19.69C19.28 19.69 17.47 18.22 17.47 16.42C17.47 14.6 19.28 13.13 21.5 13.13C23.72 13.13 25.53 14.6 25.53 16.42C25.53 18.22 23.72 19.69 21.5 19.69ZM14.78 33.48C13.29 33.48 12.09 32.01 12.09 30.19C12.09 28.38 13.29 26.91 14.78 26.91C16.27 26.91 17.47 28.38 17.47 30.19C17.47 32.01 16.27 33.48 14.78 33.48ZM21.5 14.44C22.23 14.44 22.84 15.03 22.84 15.75C22.84 16.47 22.23 17.06 21.5 17.06C20.77 17.06 20.16 16.47 20.16 15.75C20.16 15.03 20.77 14.44 21.5 14.44ZM33.59 21C33.02 21 32.47 21.12 31.96 21.35C31.1 20.28 29.94 19.37 28.54 18.67C29.56 17.27 30.17 15.57 30.17 13.74C30.17 13.7 30.17 13.67 30.17 13.63C32.12 13.23 33.59 11.53 33.59 9.49C33.59 7.16 31.64 5.25 29.26 5.25C28.020 5.25 26.88 5.76 26.12 6.56C24.78 5.74 23.2 5.25 21.5 5.25C19.8 5.25 18.2 5.74 16.88 6.56C16.13 5.76 14.98 5.25 13.74 5.25C11.36 5.25 9.41 7.16 9.41 9.49C9.41 11.52 10.88 13.21 12.81 13.63C12.81 13.67 12.81 13.7 12.81 13.74C12.81 15.57 13.44 17.29 14.44 18.67C13.06 19.37 11.9 20.28 11.04 21.35C10.53 21.12 9.98 21 9.41 21C7.17 21 5.38 22.75 5.38 24.94C5.38 27.13 7.17 28.88 9.41 28.88C9.44 28.88 9.48 28.88 9.51 28.88C9.44 29.3 9.41 29.75 9.41 30.19C9.41 33.81 11.81 36.75 14.78 36.75C16.59 36.75 18.19 35.65 19.17 33.97C19.92 34.07 20.69 34.13 21.5 34.13C22.31 34.13 23.08 34.07 23.83 33.97C24.81 35.65 26.41 36.75 28.22 36.75C31.19 36.75 33.59 33.81 33.59 30.19C33.59 29.75 33.56 29.3 33.49 28.88C33.52 28.88 33.56 28.88 33.59 28.88C35.83 28.88 37.63 27.13 37.63 24.94C37.63 22.75 35.83 21 33.59 21Z" },
  "no-one": { w: 40, h: 40, d: "M20 19.17C18.89 19.17 17.84 18.73 17.05 17.95C16.27 17.16 15.83 16.1 15.83 15C15.83 13.89 16.27 12.84 17.05 12.05C17.84 11.27 18.89 10.83 20 10.83C21.11 10.83 22.16 11.27 22.95 12.05C23.73 12.84 24.17 13.89 24.17 15C24.17 15.55 24.06 16.09 23.85 16.59C23.64 17.1 23.33 17.56 22.95 17.95C22.56 18.33 22.1 18.64 21.59 18.85C21.09 19.06 20.55 19.17 20 19.17ZM20 3.33C16.91 3.33 13.94 4.56 11.75 6.75C9.56 8.94 8.33 11.91 8.33 15C8.33 23.75 20 36.67 20 36.67C20 36.67 31.67 23.75 31.67 15C31.67 11.91 30.44 8.94 28.25 6.75C26.06 4.56 23.09 3.33 20 3.33Z" },
  "not-thought": { w: 40, h: 40, d: "M31.72 12.32L34.08 9.95C33.33 9.1 32.58 8.33 31.73 7.6L29.37 10C26.78 7.9 23.53 6.67 20 6.67C11.72 6.67 5 13.38 5 21.67C5 29.95 11.72 36.67 20 36.67C28.33 36.67 35 29.95 35 21.67C35 18.13 33.77 14.88 31.72 12.32ZM21.67 23.33H18.33V11.67H21.67V23.33ZM25 1.67H15V5H25V1.67Z" },
};

function PersonIcon({ id }: { id: string }): ReactNode {
  const p = ICON_PATHS[id];
  return (
    <svg width={p.w} height={p.h} viewBox={`0 0 ${p.w} ${p.h}`} fill="none" aria-hidden="true">
      <path d={p.d} fill="black" fillOpacity="0.45" />
    </svg>
  );
}

const persons = [
  { id: "just-me", label: "Just me", bg: "#EEDDA8" },
  { id: "someone-love", label: "Someone I love", bg: "#F1C2BC" },
  { id: "someone-lost", label: "Someone I've lost", bg: "#CBD3E2" },
  { id: "younger-self", label: "A younger version of myself", bg: "#F3CFC4" },
  { id: "no-one", label: "No one — it's a place, not a person", bg: "#D9E3BE" },
  { id: "not-thought", label: "Someone I haven't thought about in a while", bg: "#D8D0E4" },
];

interface PersonScreenProps {
  onNext: () => void;
  onBack: () => void;
  onClose: () => void;
}

export function PersonScreen({ onNext, onBack, onClose }: PersonScreenProps) {
  const { selected, pick } = useAutoAdvance(onNext);

  return (
    <div className="relative w-full h-full bg-paper overflow-hidden">
      <div className="absolute top-[32px] left-0 right-0 px-[32px] flex items-center justify-between z-20">
        <motion.button whileTap={{ scale: 0.85 }} onClick={onClose} className="t-caption font-medium">
          ← close
        </motion.button>
        <StepDots active={2} />
      </div>

      <div className="absolute top-[78px] left-0 right-0 flex flex-col items-center text-center px-[24px] z-10">
        <p className="t-title">Is there someone there?</p>
        <p className="t-label mt-[6px]">In this memory, who do you feel?</p>
      </div>

      <div className="absolute top-[148px] left-0 right-0 px-[24px] overflow-y-auto" style={{ bottom: 100 }}>
        <div className="grid grid-cols-2 gap-[7px]">
          {persons.map((person, i) => (
            <motion.button
              key={person.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, type: "spring", stiffness: 200 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => pick(person.id)}
              aria-pressed={selected === person.id}
              className="rounded-[22px] flex flex-col items-center justify-center gap-[15px] relative"
              style={{
                height: 171,
                background: person.bg,
                boxShadow: selected === person.id ? "inset 0 0 0 2px var(--ink-2), 0 10px 26px rgba(120,80,40,0.16)" : "none",
                transition: "box-shadow 0.3s ease",
              }}
            >
              {selected === person.id && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center bg-ink-2">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              )}
              <div className="opacity-55">
                <PersonIcon id={person.id} />
              </div>
              <p className="font-ui font-medium text-[14px] text-ink text-center leading-[18px] px-4">{person.label}</p>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-[36px] left-0 right-0 px-[24px] flex gap-[10px]">
        <GoBackButton onClick={onBack} />
        <NoteButton prompt="Who were you with?" />
      </div>
    </div>
  );
}
