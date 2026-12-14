import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import imgButton from "figma:asset/52449d3d7d83cbae14f90e65fa355cabf8c12a38.png";
import imgButton1 from "figma:asset/07a20a8824dd84627e3194f26afe137ec5aa7b2c.png";
import imgButton2 from "figma:asset/2600435d6434465b1571439f820ff9483bc55086.png";
import imgButton3 from "figma:asset/d1d1110aca690bd8f94351de27f1035b3af1da30.png";
import imgButton4 from "figma:asset/04ae8038ebc7a8136e82d6ad5b48a49eb0259606.png";
import imgButton5 from "figma:asset/438b1bcdd659335d563c2afaa1ac8ff208448223.png";

const TODAY = 4; // Aug 4 is "today" in the prototype

const dayPhotos: Record<number, string> = { 1: imgButton, 2: imgButton1, 3: imgButton2, 4: imgButton3, 5: imgButton4, 6: imgButton5 };

type DayMemory = { title: string; scent: string; color: string; items: { label: string; color: string }[] };

const memories: Record<number, DayMemory> = {
  1: { title: "Aug 1, 2025", scent: "Jasmine & Morning Dew", color: "#D9E3BE", items: [{ label: "Garden tea with grandmother", color: "#F1C2BC" }, { label: "Morning jasmine in the yard", color: "#CBD3E2" }] },
  2: { title: "Aug 2, 2025", scent: "Worn Leather & Rain", color: "#CBD3E2", items: [{ label: "Worn leather at the bookshop", color: "#9C8878" }, { label: "Rain on warm pavement", color: "#C6B6A4" }] },
  3: { title: "Aug 3, 2025", scent: "Sandalwood & Linen", color: "#DC8F55", items: [{ label: "Sandalwood candle at yoga", color: "#DC8F55" }, { label: "Fresh linen from the dryer", color: "#F1C2BC" }] },
  4: { title: "Aug 4, 2025", scent: "Cardamom & Petrichor", color: "#2C1F14", items: [{ label: "Coffee & cardamom at sunrise", color: "#2C1F14" }, { label: "Petrichor after the afternoon rain", color: "#CBD3E2" }] },
};

const weeks = [
  [null, null, null, null, 1, 2, 3],
  [4, 5, 6, 7, 8, 9, 10],
  [11, 12, 13, 14, 15, 16, 17],
  [18, 19, 20, 21, 22, 23, 24],
  [25, 26, 27, 28, 29, 30, 31],
];

interface AllMomentsScreenProps {
  onNavigate: (screen: string) => void;
}

export function AllMomentsScreen({ onNavigate }: AllMomentsScreenProps) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const selectedMemory = selectedDay != null ? memories[selectedDay] ?? null : null;
  const isFuture = selectedDay != null && selectedDay > TODAY;

  return (
    <div className="relative w-full h-full bg-paper flex flex-col overflow-hidden">

      <div className="relative flex-1 overflow-y-auto pb-[82px]">
        <div className="px-[14px] pt-[120px]">
          <div className="flex flex-col gap-[8px] mb-3">
            <h1 className="t-display m-0">All moments</h1>
            <div className="flex items-center justify-between">
              <p className="t-label w-[178px]">Small rituals for your memory</p>
              <motion.button whileTap={{ scale: 0.95 }} onClick={() => onNavigate("todaysMoments")} className="font-ui text-[14px] text-ink-2 underline underline-offset-4">
                Today's Moments
              </motion.button>
            </div>
          </div>

          {/* Month navigation (single month in the prototype) */}
          <div className="flex items-center justify-between mb-4 mt-4">
            <motion.button whileTap={{ scale: 0.85 }} aria-label="Previous month" className="w-[36px] h-[36px] bg-card shadow-[inset_0_0_0_0.5px_var(--line-strong)] rounded-full flex items-center justify-center">
              <svg width="8" height="14" viewBox="0 0 6.67 11.67" fill="none">
                <path d="M5.92 0.75L0.75 5.83L5.92 10.92" stroke="black" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.button>
            <p className="t-heading">Aug 2025</p>
            <motion.button whileTap={{ scale: 0.85 }} aria-label="Next month" className="w-[36px] h-[36px] bg-card shadow-[inset_0_0_0_0.5px_var(--line-strong)] rounded-full flex items-center justify-center">
              <svg width="8" height="14" viewBox="0 0 6.67 11.67" fill="none">
                <path d="M0.75 0.75L5.92 5.83L0.75 10.92" stroke="black" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.button>
          </div>

          <div className="grid grid-cols-7 mb-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i} className="flex justify-center">
                <p className="t-label">{d}</p>
              </div>
            ))}
          </div>

          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 mb-1">
              {week.map((day, di) => {
                if (!day) return <div key={di} className="w-[42px] h-[42px]" />;
                const isToday = day === TODAY;
                const isSelected = day === selectedDay;
                const future = day > TODAY;
                const photo = dayPhotos[day] && day <= TODAY ? dayPhotos[day] : null;
                return (
                  <div key={di} className="flex justify-center">
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => setSelectedDay(day)}
                      aria-label={`August ${day}${isToday ? ", today" : ""}`}
                      aria-pressed={isSelected}
                      className="w-[42px] h-[42px] flex flex-col items-center justify-center rounded-[14px] relative overflow-hidden"
                      style={{
                        opacity: future ? 0.35 : 1,
                        outline: isSelected ? `2px solid ${isToday ? "#2C1F14" : "#2C1F14"}` : "none",
                        outlineOffset: "2px",
                        background: photo ? "transparent" : isToday ? "var(--wash)" : "transparent",
                      }}
                    >
                      {photo && (
                        <>
                          <img src={photo} alt="" className="absolute inset-0 w-full h-full object-cover" />
                          <div className="absolute inset-0" style={{ background: isSelected ? "#00000055" : "#00000044" }} />
                        </>
                      )}
                      <p
                        className="relative font-ui text-[14px]"
                        style={{ color: photo ? "#fff" : "var(--ink)", textShadow: photo ? "0px 1px 3px #000000AA" : "none" }}
                      >
                        {day}
                      </p>
                    </motion.button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Memory / empty board */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDay ?? "none"}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="px-[14px] mt-6"
          >
            {selectedMemory ? (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-[8px] h-[8px] rounded-full" style={{ background: selectedMemory.color }} />
                  <p className="t-label">{selectedMemory.scent}</p>
                </div>
                <p className="t-title mb-1">Memories in {selectedMemory.title}</p>
                <p className="t-label mb-3">Do you remember..?</p>
                <div className="flex flex-col gap-[3px]">
                  {selectedMemory.items.map((item, i) => (
                    <div key={i}>
                      <motion.button
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onNavigate("closeEyes")}
                        className="w-full h-[62px] flex items-center gap-[12px] px-[16px] rounded-[16px]"
                        style={{ background: "var(--card)", boxShadow: "inset 0 0 0 0.5px var(--line-strong)" }}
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
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 gap-3 rounded-[22px]" style={{ background: "var(--card)", boxShadow: "inset 0 0 0 0.5px var(--line)" }}>
                <div className="w-[48px] h-[48px] rounded-full flex items-center justify-center" style={{ background: "var(--wash)" }}>
                  <p className="text-[22px]">{isFuture ? "✦" : "○"}</p>
                </div>
                <p className="t-heading text-center px-6">
                  {isFuture ? "A memory waiting to be made" : "No memories recorded for this day"}
                </p>
                <p className="t-label text-center">
                  {isFuture ? "This day hasn't arrived yet" : "Try another day"}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
