import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useDragControls } from "motion/react";

// "Add a note" — opens a soft bottom sheet with a text field. The note is kept
// for this step only; the button then reads "Note added".
export function NoteButton({ prompt = "What comes to mind?" }: { prompt?: string }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [draft, setDraft] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);
  const controls = useDragControls();

  useEffect(() => {
    if (open) setTimeout(() => ref.current?.focus(), 250);
  }, [open]);

  const save = () => {
    setNote(draft.trim());
    setOpen(false);
  };

  return (
    <>
      <motion.button
        type="button"
        whileTap={{ scale: 0.96 }}
        onClick={() => {
          setDraft(note);
          setOpen(true);
        }}
        className="btn btn-secondary flex-1"
      >
        <span>{note ? "Note added" : "Add a note"}</span>
        {note && <span className="size-[6px] rounded-full bg-ink" aria-hidden="true" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div className="absolute inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-label="Close note" className="absolute inset-0 bg-[rgba(44,31,20,0.28)] border-0 cursor-default" onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              aria-label="Add a note"
              className="absolute left-0 right-0 bottom-0 rounded-t-[28px] bg-card px-[24px] pt-[14px] pb-[32px] shadow-[0_-12px_40px_rgba(44,31,20,0.12)]"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              drag="y"
              dragListener={false}
              dragControls={controls}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.04, bottom: 0.7 }}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.y > 100 || info.velocity.y > 600) setOpen(false);
              }}
            >
              <div className="-mx-[24px] -mt-[14px] pt-[14px] pb-[18px] cursor-grab active:cursor-grabbing touch-none" onPointerDown={(e) => controls.start(e)}>
                <div className="mx-auto h-[4px] w-[36px] rounded-full bg-[rgba(44,31,20,0.18)]" />
              </div>
              <p className="t-label">A note for this moment</p>
              <p className="t-title mt-[4px] mb-[14px]">{prompt}</p>
              <textarea
                ref={ref}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setOpen(false);
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save();
                }}
                rows={4}
                placeholder="A few words are enough…"
                className="w-full resize-none rounded-[18px] bg-paper border border-solid border-line px-[16px] py-[14px] t-voice-sm placeholder:text-ink-4 outline-none focus:border-ink"
              />
              <div className="flex gap-[10px] mt-[16px]">
                <button type="button" onClick={() => setOpen(false)} className="btn btn-secondary flex-1 cursor-pointer border-0">
                  Cancel
                </button>
                <button type="button" onClick={save} className="btn btn-primary flex-1 cursor-pointer border-0">
                  Save note
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
