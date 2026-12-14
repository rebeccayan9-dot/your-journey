import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { MaskGroup } from "../../imports/HeaderGlow";
import { JourneyTabs } from "../components/JourneyTabs";
import { SCREEN_PATHS } from "./routes";

// Shell shared by the Weekly and Insight tabs (combined Figma prototype version).
function JourneyShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-paper">
      <MaskGroup idPrefix="journey2" />
      <div className="absolute inset-0 overflow-y-auto pb-[100px] z-10">
        <div className="absolute left-0 top-[125px] px-[28px] w-[269px] flex flex-col items-start">
          <h1 className="t-display m-0">Your journey</h1>
          <p className="t-label mt-[6px]">Unlocked after 3 months</p>
        </div>
        <JourneyTabs />
        <div className="w-full pt-[330px]">{children}</div>
      </div>
    </div>
  );
}

// Monday at the top, clockwise. Each entry is a memory found that day.
const WEEK: { day: string; memories: { name: string; tone: string; mark: string }[] }[] = [
  { day: "M", memories: [{ name: "Osmanthus", tone: "#EEDDA8", mark: "#CFAE52" }] },
  { day: "T", memories: [] },
  { day: "W", memories: [{ name: "Rain", tone: "#CBD3E2", mark: "#8494B4" }] },
  { day: "T", memories: [{ name: "Coffee", tone: "#F3CFC4", mark: "#E0A08D" }, { name: "Sea breeze", tone: "#CBD3E2", mark: "#8494B4" }] },
  { day: "F", memories: [{ name: "Old library", tone: "#F0B98F", mark: "#DC8F55" }] },
  { day: "S", memories: [] },
  { day: "S", memories: [] },
];
const WEEK_COUNT = WEEK.reduce((n, d) => n + d.memories.length, 0);

function WeekRing() {
  const C = 150; // centre of a 300px box
  const R = 118; // ring radius
  const at = (i: number, r: number) => {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
    return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
  };
  return (
    <div className="relative w-[300px] h-[300px]" role="img" aria-label={`This week: ${WEEK_COUNT} memories over 7 days`}>
      <style>{`
        @keyframes week-breathe { 0%,100% { transform: scale(1) } 50% { transform: scale(1.12) } }
        .week-dot { animation: week-breathe 4.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .week-dot { animation: none } }
      `}</style>
      <svg width="300" height="300" viewBox="0 0 300 300" className="absolute inset-0" aria-hidden="true">
        <motion.circle cx={C} cy={C} r={R} fill="none" stroke="var(--line-strong)" strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: "easeInOut" }}
          transform={`rotate(-90 ${C} ${C})`} />
      </svg>
      {WEEK.map((d, i) => {
        const label = at(i, R + 22);
        const dot = at(i, R);
        const n = d.memories.length;
        return (
          <div key={i}>
            <span className="absolute t-label -translate-x-1/2 -translate-y-1/2" style={{ left: label.x, top: label.y, color: n ? "var(--ink-2)" : "var(--ink-4)" }}>{d.day}</span>
            {n === 0 ? (
              <motion.span className="absolute rounded-full bg-line-strong -translate-x-1/2 -translate-y-1/2" style={{ left: dot.x, top: dot.y, width: 6, height: 6 }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 + i * 0.08 }} />
            ) : (
              d.memories.map((m, k) => {
                // two memories on one day sit side by side along the ring
                const q = at(i + (k - (n - 1) / 2) * 0.34, R);
                return (
                  <motion.span key={m.name} title={m.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: q.x, top: q.y }}
                    initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.25 + i * 0.08 + k * 0.05 }}>
                    <span className="week-dot flex items-center justify-center rounded-full" style={{ width: 22, height: 22, background: m.tone, boxShadow: `0 0 0 4px var(--paper), 0 4px 12px ${m.mark}55`, animationDelay: `${-(i * 0.6 + k * 0.3)}s` }}>
                      <span className="block rounded-full" style={{ width: 8, height: 8, background: m.mark }} />
                    </span>
                  </motion.span>
                );
              })
            )}
          </div>
        );
      })}
      <motion.div className="absolute rounded-full bg-paper-2 flex flex-col items-center justify-center text-center"
        style={{ left: C - 78, top: C - 78, width: 156, height: 156 }}
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.15 }}>
        <p className="t-label">This week</p>
        <p className="t-voice mt-[2px]" style={{ color: "var(--honey)" }}>{WEEK_COUNT}</p>
        <p className="t-heading" style={{ marginTop: -2 }}>memories</p>
      </motion.div>
    </div>
  );
}

export function JourneyWeeklyTab() {
  const navigate = useNavigate();
  return (
    <JourneyShell>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: "easeOut" }} className="flex flex-col items-center pt-[4px]">
        <div className="w-full flex justify-end px-[14px] mb-[20px]">
          <button type="button" onClick={() => navigate(SCREEN_PATHS.historyReport)} className="bg-transparent border-0 border-b border-solid border-ink-3 p-0 cursor-pointer t-caption font-medium">
            All History
          </button>
        </div>

        {/* This week as a clock of days: each memory sits on the day it was
            found, in its own colour; quiet days keep a small mark. */}
        <WeekRing />

        <div className="mt-[36px] w-full px-[14px]">
          <button type="button" onClick={() => navigate(SCREEN_PATHS.weeklyReport)} className="btn btn-primary w-full border-0 cursor-pointer active:scale-[0.97] transition-transform">
            Continue
          </button>
        </div>
      </motion.div>
    </JourneyShell>
  );
}

const BUBBLES = [
  { top: 10, left: 10, size: 110, bg: "#D8D0E4", pct: "13%", label: "Musky" },
  { top: 20, left: 130, size: 85, bg: "#F0B98F", pct: "10%", label: "Spicy" },
  { top: 40, left: 230, size: 80, bg: "#E6DCCD", pct: "10%", label: "Smoky" },
  { top: 135, left: 15, size: 75, bg: "#D9E3BE", pct: "7%", label: "Earthy" },
  { top: 125, left: 105, size: 120, bg: "#F1C2BC", pct: "15%", label: "Fruity", big: true },
  { top: 135, left: 240, size: 100, bg: "#F3CFC4", pct: "15%", label: "Gourmand" },
  { top: 260, left: 40, size: 110, bg: "#CBD3E2", pct: "14%", label: "Aquatic" },
  { top: 265, left: 170, size: 70, bg: "#EEDDA8", pct: "8%", label: "Citrus" },
];

const MOODS = [
  { label: "Nostalgic", color: "#9DB27A", w1: "40%", w2: "20%", c2: "#8494B4" },
  { label: "Joyful", color: "#F1C2BC", w1: "15%", w2: "60%", c2: "#DC8F55" },
  { label: "Melancholy", color: "#8494B4", w1: "45%", w2: "25%", c2: "#A091BE" },
  { label: "Peaceful", color: "#8494B4", w1: "30%", w2: "15%", c2: "#D9877D" },
  { label: "Energizing", color: "#CFAE52", w1: "35%", w2: "30%", c2: "#CFAE52" },
  { label: "Romantic", color: "#D9877D", w1: "70%", w2: "0%", c2: "" },
];

const DAY: { label: string; parts: [string, string][] }[] = [
  { label: "Morning", parts: [["30%", "#F1C2BC"], ["25%", "#D9877D"], ["45%", "#A091BE"]] },
  { label: "Noon", parts: [["45%", "#DC8F55"], ["55%", "#A091BE"]] },
  { label: "Afternoon", parts: [["20%", "#9DB27A"], ["80%", "#DC8F55"]] },
  { label: "Evening", parts: [["25%", "#CFAE52"], ["50%", "#8494B4"], ["25%", "#A091BE"]] },
];

const h2 = "t-heading mb-[16px]";

export function JourneyInsightTab() {
  return (
    <JourneyShell>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: "easeOut" }} className="flex flex-col pt-[20px] pb-[40px] px-[14px]">
        <h2 className={h2}>Your overall scent breakdown</h2>
        <div className="relative h-[400px] w-full mb-[40px] max-w-[360px] mx-auto" role="img" aria-label="Scent family breakdown">
          {BUBBLES.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 * (i + 1) }}
              className="absolute rounded-full flex flex-col items-center justify-center text-ink font-ui"
              style={{ top: b.top, left: b.left, width: b.size, height: b.size, background: b.bg }}
            >
              <span className={b.big ? "text-[16px]" : "text-[14px]"}>{b.pct}</span>
              <span className={b.big ? "text-[14px]" : "text-[12px]"}>{b.label}</span>
            </motion.div>
          ))}
        </div>

        <h2 className={h2}>The mood each scent carries</h2>
        <div className="flex flex-col gap-[15px] mb-[40px]">
          {MOODS.map((mood, idx) => (
            <motion.div key={mood.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + idx * 0.1 }} className="flex items-center">
              <div className="w-[100px] shrink-0">
                <div className="inline-block px-[12px] py-[4px] rounded-full border border-solid border-[rgba(200,150,150,0.3)] bg-[rgba(255,255,255,0.5)]">
                  <span className="t-caption" style={{ color: "var(--ink-2)" }}>{mood.label}</span>
                </div>
              </div>
              <div className="flex-1 flex gap-[10px] items-center">
                <motion.div initial={{ width: 0 }} animate={{ width: mood.w1 }} transition={{ duration: 1, delay: 0.3 + idx * 0.1, type: "spring", stiffness: 100 }} style={{ height: 12, background: mood.color, borderRadius: 6, opacity: 0.8 }} />
                {mood.w2 !== "0%" && (
                  <motion.div initial={{ width: 0 }} animate={{ width: mood.w2 }} transition={{ duration: 1, delay: 0.5 + idx * 0.1, type: "spring", stiffness: 100 }} style={{ height: 12, background: mood.c2, borderRadius: 6, opacity: 0.8 }} />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <h2 className={h2}>Your scents collected during the day</h2>
        <div className="flex justify-between items-end h-[200px] px-[10px] mb-[20px]">
          {DAY.map((d, di) => (
            <div key={d.label} className="flex flex-col items-center gap-[10px]">
              <div className="w-[64px] h-[180px] rounded-[16px] overflow-hidden flex flex-col justify-end bg-card shadow-[inset_0_0_0_0.5px_var(--line)]">
                {d.parts.map(([h, c], pi) => (
                  <motion.div key={pi} initial={{ height: 0 }} animate={{ height: h }} transition={{ delay: 0.2 + di * 0.1 + pi * 0.2, duration: 0.8 }} className="w-full" style={{ background: c }} />
                ))}
              </div>
              <span className="t-caption">{d.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </JourneyShell>
  );
}
