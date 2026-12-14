import { NoteButton } from "./NoteButton";
import { useAutoAdvance, GoBackButton } from "./autoAdvance";
import { motion } from "motion/react";
import { StepDots } from "./EmotionWheelScreen";

const places = [
  { id: "childhood", label: "Childhood home", color: "#F1C2BC", size: 180, x: 0, y: 336 },
  { id: "someone-else", label: "Someone else's home", color: "#F0B98F", size: 211, x: 182, y: 203 },
  { id: "no-longer", label: "A place I no longer visit", color: "#CBD3E2", size: 110, x: 176, y: 406 },
  { id: "never-been", label: "Somewhere I've never been", color: "#D9E3BE", size: 130, x: 76, y: 147 },
  { id: "nowhere", label: "Nowhere specific — just a feeling", color: "#EEDDA8", size: 153, x: 0, y: 13 },
  { id: "outdoors", label: "Outdoors / in nature", color: "#D9E3BE", size: 104, x: 0, y: 237 },
  { id: "room-loved", label: "A room I loved", color: "#F3CFC4", size: 82, x: 200, y: 130 },
  { id: "room-leave", label: "A room I tried to leave", color: "#CBD3E2", size: 119, x: 282, y: 94 },
];

interface PlaceBubblesScreenProps {
  onNext: () => void;
  onBack: () => void;
  onClose: () => void;
  step: number;
}

export function PlaceBubblesScreen({ onNext, onBack, onClose }: PlaceBubblesScreenProps) {
  const { selected, pick } = useAutoAdvance(onNext);

  return (
    <div className="relative w-full h-full bg-paper overflow-hidden">
      <div className="absolute top-[32px] left-0 right-0 px-[32px] flex items-center justify-between z-20">
        <motion.button whileTap={{ scale: 0.85 }} onClick={onClose} className="t-caption font-medium">
          ← close
        </motion.button>
        <StepDots active={1} />
      </div>

      <div className="absolute top-[80px] left-0 right-0 flex flex-col items-center text-center px-[24px] z-10">
        <p className="t-title">Where does it take you?</p>
        <p className="t-label mt-[6px]">Let the smell lead.</p>
      </div>

      <div className="absolute" style={{ top: 140, left: 0, right: 0, height: 520 }}>
        {places.map((place, i) => (
          <motion.div
            key={place.id}
            className="absolute"
            style={{ left: place.x, top: place.y }}
            animate={{ y: [0, -14, -6, -16, 0], x: [0, 3, -2, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2.8 + i * 0.37, ease: "easeInOut", delay: i * 0.18 }}
          >
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => pick(place.id)}
              aria-pressed={selected === place.id}
              className="rounded-full flex items-center justify-center"
              style={{
                width: place.size,
                height: place.size,
                background: place.color,
                boxShadow: selected === place.id ? "inset 0 0 0 2px var(--ink-2), 0 10px 26px rgba(120,80,40,0.16)" : "0 6px 18px rgba(120,80,40,0.08)",
                transition: "box-shadow 0.3s ease",
              }}
            >
              <motion.div animate={selected === place.id ? { scale: [1, 1.06, 1] } : {}} transition={{ duration: 0.3 }} className="px-4 flex flex-col items-center gap-[6px]">
                <p className="font-ui text-[14px] text-ink text-center leading-[19px]" style={{ width: place.size * 0.7 }}>
                  {place.label}
                </p>
              </motion.div>
            </motion.button>
          </motion.div>
        ))}
      </div>

      <div className="absolute bottom-[36px] left-0 right-0 px-[24px] flex gap-[10px]">
        <GoBackButton onClick={onBack} />
        <NoteButton prompt="Where were you?" />
      </div>
    </div>
  );
}
