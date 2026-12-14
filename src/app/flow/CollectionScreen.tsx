import { useState } from "react";
import { motion } from "motion/react";

const filters = [
  { id: "all", label: "All", count: 41 },
  { id: "nostalgic", label: "Nostalgic", count: 14 },
  { id: "joyful", label: "Joyful", count: 2 },
  { id: "peaceful", label: "Peaceful", count: 2 },
];

const scents = [
  { id: "1", mood: "nostalgic", name: "Osmanthus", color: "#EEDDA8" },
  { id: "2", mood: "nostalgic", name: "Old library", color: "#F0B98F" },
  { id: "3", mood: "nostalgic", name: "Garden at dusk", color: "#D8D0E4" },
  { id: "4", mood: "peaceful", name: "Petrichor", color: "#D9E3BE" },
  { id: "5", mood: "peaceful", name: "Rain", color: "#CBD3E2" },
  { id: "6", mood: "joyful", name: "Coffee", color: "#F3CFC4" },
  { id: "7", mood: "joyful", name: "Sea breeze", color: "#CBD3E2" },
  { id: "8", mood: "nostalgic", name: "Woodwood", color: "#F1C2BC" },
];

const dotColors = ["#9DB27A", "#A091BE", "#CFAE52", "#DC8F55", "#D9877D", "#8494B4"];

// Seeded so the cluster looks the same every visit
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const dots = Array.from({ length: 250 }).map((_, i) => {
  const angle = rand(i + 1) * Math.PI * 2;
  const radius = 30 + rand(i + 501) * 90;
  const angleNormalized = (angle + Math.PI) / (Math.PI * 2);
  return {
    id: i,
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    size: 3 + rand(i + 1001) * 3,
    color: dotColors[Math.floor(angleNormalized * dotColors.length) % dotColors.length],
    delay: rand(i + 1501) * 0.5,
  };
});

export function CollectionScreen() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="relative w-full h-full bg-paper overflow-hidden flex flex-col">

      <div className="flex-1 overflow-y-auto pb-[100px] z-10 px-[14px]">
        <div className="pt-[60px] flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="t-display m-0">Your collection</h1>
            <p className="t-label mt-[6px]">41 memories · a life in smells</p>
          </div>
          <button type="button" aria-label="Add a scent" className="w-[36px] h-[36px] rounded-full bg-paper-2 shadow-[inset_0_0_0_0px_var(--line-strong)] flex items-center justify-center cursor-pointer border-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1V13M1 7H13" stroke="#2C1F14" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-[8px] mt-[24px] overflow-x-auto pb-[4px]" style={{ scrollbarWidth: "none" }}>
          {filters.map((filter) => {
            const on = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={on}
                className={`flex items-center gap-[4px] px-[16px] py-[6px] rounded-full border border-solid whitespace-nowrap transition-colors cursor-pointer ${
                  on ? "bg-honey text-white border-honey" : "bg-transparent text-ink-2 border-line-strong"
                }`}
              >
                <span className="font-ui font-medium text-[13px]">{filter.label}</span>
                <span className={`font-ui text-[11px] ${on ? "text-white/60" : "text-ink-3"}`}>{filter.count}</span>
              </button>
            );
          })}
        </div>

        {/* Dot cluster */}
        <div className="relative w-full h-[280px] flex items-center justify-center mt-[30px] mb-[30px]">
          <div className="relative w-[200px] h-[200px]">
            {dots.map((dot) => (
              <motion.div
                key={dot.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: dot.delay }}
                className="absolute rounded-full"
                style={{ width: dot.size, height: dot.size, backgroundColor: dot.color, top: `calc(50% + ${dot.y}px - ${dot.size / 2}px)`, left: `calc(50% + ${dot.x}px - ${dot.size / 2}px)` }}
              />
            ))}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center bg-paper rounded-full w-[80px] h-[80px] flex flex-col items-center justify-center">
              <p className="t-display leading-none">41</p>
              <p className="t-label mt-[2px]">entries</p>
            </div>
          </div>
        </div>

        {/* Scents grid */}
        <div className="grid grid-cols-4 gap-y-[24px] gap-x-[8px] mt-[10px]">
          {scents.map((scent) => (
            <div
              key={scent.id}
              className="flex flex-col items-center gap-[8px] transition-[opacity,transform] duration-300"
              style={{ opacity: activeFilter === "all" || scent.mood === activeFilter ? 1 : 0.22, transform: activeFilter === "all" || scent.mood === activeFilter ? "none" : "scale(0.92)" }}
            >
              <div className="w-[64px] h-[64px] rounded-full" style={{ backgroundColor: scent.color }} />
              <p className="t-caption text-center" style={{ color: "var(--ink-2)" }}>{scent.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
