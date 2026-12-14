import { motion } from "motion/react";

interface MakeSureScreenProps {
  onSave: () => void;
  onBack: () => void;
  onNotThis: () => void;
}

const meta = { fontFamily: "var(--font-ui)", fontSize: 10, letterSpacing: "1px", textTransform: "uppercase" as const, color: "var(--ink-2)", lineHeight: "13.9px", margin: 0 };
const metaValue = { fontFamily: "var(--font-ui)", fontSize: 14, lineHeight: "24.5px", color: "var(--ink)", margin: 0 };
const tagText = { fontFamily: "var(--font-ui)", fontSize: 12, letterSpacing: 0.12, lineHeight: "15.6px", margin: 0 };

function StarDots({ count, total }: { count: number; total: number }) {
  return (
    <div className="flex gap-[6px] items-center" aria-label={`${count} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ width: 7, height: 7, borderRadius: 9999, background: i < count ? "var(--honey)" : "var(--line-strong)" }} />
      ))}
    </div>
  );
}

export function MakeSureScreen({ onSave, onBack, onNotThis }: MakeSureScreenProps) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-paper">
      {/* Header: the memory's own colour (osmanthus → honey) */}
      <div className="absolute left-0 top-0 w-full bg-mem-honey" style={{ height: 282 }}>
        <motion.button
          whileTap={{ opacity: 0.6 }}
          onClick={onBack}
          className="t-caption font-medium"
          style={{ position: "absolute", top: 32, left: 32, color: "var(--ink-2)", background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          ← back
        </motion.button>

        <div className="absolute flex flex-col gap-[20px] items-start" style={{ top: 164, left: 14, right: 14 }}>
          <h1 className="t-voice" style={{ margin: 0 }}>Osmanthus</h1>
          <div className="flex gap-[35px] items-center">
            <div className="flex flex-col">
              <p style={meta}>Encountered</p>
              <p style={metaValue}>August 2025</p>
            </div>
            <div className="flex flex-col">
              <p style={meta}>Location</p>
              <p style={metaValue}>Grandma's Backyard</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main card content */}
      <div className="absolute flex flex-col gap-[19px] items-start px-[14px]" style={{ top: 306, left: 0, right: 0 }}>
        <p className="t-voice-sm" style={{ margin: 0, width: "100%" }}>
          "A warmth I'd forgotten — sweet without being heavy, like afternoon light through a window in late summer, carrying someone I love closer than memory usually allows."
        </p>

        <div className="flex gap-[8px] items-center flex-wrap">
          {["tender", "nostalgic"].map((tag) => (
            <div key={tag} className="flex items-center justify-center px-[12px] py-[6px] rounded-[99px] bg-paper-2">
              <p style={{ ...tagText, color: "var(--ink-2)" }}>{tag}</p>
            </div>
          ))}
          <div className="flex items-center justify-center px-[12px] py-[6px] rounded-full bg-honey">
            <p style={{ ...tagText, color: "#fff" }}>Very pleasant</p>
          </div>
        </div>

        <div className="flex items-center gap-[12px]">
          <StarDots count={4} total={5} />
          <p className="t-caption" style={{ margin: 0 }}>Pleasant</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="absolute flex gap-[14px] px-[14px]" style={{ bottom: 90, left: 0, right: 0 }}>
        <motion.button whileTap={{ scale: 0.97 }} onClick={onSave} className="btn btn-primary flex-1 border-0 cursor-pointer">Yes, this is it</motion.button>
        <motion.button whileTap={{ scale: 0.97 }} onClick={onNotThis} className="btn btn-secondary flex-1 border-0 cursor-pointer">Not this one</motion.button>
      </div>
    </div>
  );
}
