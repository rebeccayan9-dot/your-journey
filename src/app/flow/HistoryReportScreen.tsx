import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

interface HistoryItemProps {
  timeframe: string;
  count: number;
  preview: string;
  expandedContent: ReactNode;
  isInitiallyExpanded?: boolean;
}

const body = "t-body";
const opsz = { fontVariationSettings: "'opsz' 9" };

function Chevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C6B6A4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-[4px]" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function HistoryCard({ timeframe, count, preview, expandedContent, isInitiallyExpanded = false }: HistoryItemProps) {
  const [isExpanded, setIsExpanded] = useState(isInitiallyExpanded);

  return (
    <div className="w-full flex flex-col shrink-0">
      <p className="t-label mb-[12px] pl-[4px]">{timeframe}</p>
      <motion.button
        type="button"
        layout
        aria-expanded={isExpanded}
        onClick={() => setIsExpanded(!isExpanded)}
        className="block text-left bg-card rounded-[22px] shadow-[inset_0_0_0_0.5px_var(--line-strong)] w-full cursor-pointer overflow-hidden border-0 p-0"
      >
        <motion.div layout className="p-[24px] pb-[30px] flex flex-col relative">
          <motion.div layout className="flex justify-between items-start">
            <p className={body} style={opsz}>
              You spent time with <span className="text-ink">{count} memories</span>.
            </p>
            <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}>
              <Chevron />
            </motion.div>
          </motion.div>

          <AnimatePresence initial={false} mode="wait">
            {isExpanded ? (
              <motion.div key="expanded" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className={`mt-[25px] ${body} flex flex-col gap-[25px]`} style={opsz}>
                {expandedContent}
              </motion.div>
            ) : (
              <motion.div key="collapsed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className={`mt-[25px] relative ${body}`} style={opsz}>
                <p>{preview}</p>
                <div className="absolute -inset-x-[24px] bottom-[-30px] h-[60px] bg-gradient-to-t from-card via-[rgba(255,255,255,0.8)] to-transparent pointer-events-none" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.button>
    </div>
  );
}

export function HistoryReportScreen({ onClose }: { onClose: () => void }) {
  return (
    <div className="relative w-full h-full bg-paper overflow-hidden flex flex-col">
      <div className="flex-none h-[74px] relative bg-paper z-50">
        <div className="absolute top-[32px] left-0 right-0 px-[32px] flex items-center justify-between">
          <button type="button" onClick={onClose} className="bg-transparent border-0 p-0 cursor-pointer t-caption font-medium">
            ← back
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-line" />
      </div>

      <div className="flex-1 overflow-y-auto pt-[36px] px-[28px] pb-[100px] flex flex-col">
        <div className="flex flex-col gap-[4px] mb-[40px]">
          <p className="t-label">Report</p>
          <h1 className="t-display m-0">History report</h1>
          <p className="t-body">Tap a week to open it</p>
        </div>

        <motion.div layout className="flex flex-col gap-[35px]">
          <HistoryCard
            timeframe="This week"
            count={5}
            preview="You returned to osmanthus twice — "
            isInitiallyExpanded
            expandedContent={
              <>
                <p>You returned to osmanthus twice — once in the morning, once late at night. The two visits felt different to you.</p>
                <p>You added something new: a city you visited last month. You said you weren't ready to forget it yet.</p>
                <p>
                  Your collection now has <span className="text-ink">41 memories</span>. That's a lot of life.
                </p>
              </>
            }
          />
          <HistoryCard
            timeframe="Last week"
            count={7}
            preview="You returned to rose twice — "
            expandedContent={
              <>
                <p>You returned to rose twice — a gentle reminder of the garden you visited last spring. It seemed to ground you.</p>
                <p>You revisited an old memory you hadn't touched in months. Sometimes comfort is found in the familiar.</p>
              </>
            }
          />
          <HistoryCard
            timeframe="2 weeks ago"
            count={4}
            preview="You returned to ocean 3 times — "
            expandedContent={
              <>
                <p>You returned to ocean 3 times — seeking the vastness and calm it brings. It was a week of reflection.</p>
                <p>Your focus remained on natural scents, keeping you tethered to the outdoors.</p>
              </>
            }
          />
        </motion.div>
      </div>
    </div>
  );
}
