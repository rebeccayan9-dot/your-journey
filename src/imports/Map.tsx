import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useHideNav } from "../app/components/navState";
import svgPaths from "./svg-8cj2h4zqu5";
import { MaskGroup } from "./HeaderGlow";
import { JourneyTabs } from "../app/components/JourneyTabs";
import DivIPhone16ProCard from "./DivIPhone16ProCard-4-1859";

function DropShadowFilter({ id, w, h }: { id: string; w: number; h: number }) {
  return (
    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height={h} id={id} width={w} x="0" y="0">
      <feFlood floodOpacity="0" result="BackgroundImageFix" />
      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
      <feOffset dy="4" />
      <feGaussianBlur stdDeviation="9" />
      <feComposite in2="hardAlpha" operator="out" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.752941 0 0 0 0 0.470588 0 0 0 0 0.25098 0 0 0 0.267 0" />
      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow" />
      <feBlend in="SourceGraphic" in2="effect1_dropShadow" mode="normal" result="shape" />
    </filter>
  );
}

// "Home" place marker
function Container8() {
  return (
    <div className="absolute h-[44px] left-[65px] top-[338px] w-[43px]" data-name="Container">
      <div className="absolute inset-[-31.82%_-41.86%_-50%_-41.86%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 79 80">
          <g filter="url(#filter0_d_3_665)">
            <path d={svgPaths.pdbc0900} fill="#F3CFC4" shapeRendering="crispEdges" />
            <path d={svgPaths.p2b230700} fill="black" fillOpacity="0.45" />
          </g>
          <defs>
            <DropShadowFilter id="filter0_d_3_665" w={79} h={80} />
          </defs>
        </svg>
      </div>
    </div>
  );
}

function SiMoonFill() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="si:moon-fill">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <path d={svgPaths.p1a073a70} fill="black" fillOpacity="0.45" />
      </svg>
    </div>
  );
}

// "Evening" marker
function Container9() {
  return (
    <div className="absolute bg-[#CBD3E2] content-stretch flex items-center justify-center left-[287px] rounded-[22.999px] shadow-[0_4px_14px_rgba(44,31,20,0.08)] size-[44px] top-[504px]" data-name="Container">
      <SiMoonFill />
    </div>
  );
}

// "Me" marker
function Container10() {
  return (
    <div className="absolute left-[270px] size-[44px] top-[333px]" data-name="Container">
      <div className="absolute inset-[-31.82%_-40.91%_-50%_-40.91%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 80 80">
          <g filter="url(#filter0_d_3_674)">
            <path d={svgPaths.p14cf4700} fill="#D9E3BE" shapeRendering="crispEdges" />
            <path d={svgPaths.p1272bc80} fill="black" fillOpacity="0.45" />
          </g>
          <defs>
            <DropShadowFilter id="filter0_d_3_674" w={80} h={80} />
          </defs>
        </svg>
      </div>
    </div>
  );
}

function YourJourney() {
  return (
    <div className="absolute content-stretch flex flex-col font-normal items-start left-0 px-[28px] top-[125px] w-[269px]" data-name="Your Journey">
      <h1 className="t-display m-0">Your journey</h1>
      <p className="t-label mt-[6px]">Unlocked after 3 months</p>
    </div>
  );
}

function Streak() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] h-[51px] items-end left-[304px] pr-[28px] top-[681px] w-[98px]">
      <p className="t-display text-right w-full">45</p>
      <div className="bg-line h-px shrink-0 w-[69px]" />
      <p className="t-label text-right whitespace-nowrap">day streak</p>
    </div>
  );
}

// Ripple ring rendered centered on the dot
function RippleRing({ color }: { color: string }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        inset: "-50%",
        border: `1.5px solid ${color}`,
        animation: "map-ripple 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
      }}
    />
  );
}

type Dot = {
  id: string;
  color: string;
  className: string;
  ellipse?: boolean; // 19x20 dots
};

const DOTS: Dot[] = [
  { id: "pink", color: "#F1C2BC", className: "left-[148px] size-[19px] top-[449px]" },
  { id: "red", color: "#D9877D", className: "left-[94px] size-[19px] top-[493px]" },
  { id: "blue", color: "#8494B4", className: "h-[20px] left-[211px] top-[636px] w-[19px]", ellipse: true },
  { id: "yellow-b", color: "#CFAE52", className: "-translate-x-1/2 h-[20px] left-[calc(50%+11.5px)] top-[517px] w-[19px]", ellipse: true },
  { id: "yellow-t", color: "#CFAE52", className: "-translate-x-1/2 left-[calc(50%+3.5px)] size-[19px] top-[385px]" },
  { id: "green", color: "#9DB27A", className: "left-[129px] size-[19px] top-[556px]" },
  { id: "purple", color: "#A091BE", className: "left-[295px] size-[19px] top-[614px]" },
  { id: "grey", color: "#9C8878", className: "left-[246px] size-[19px] top-[427px]" },
];

function MapDot({ dot, rippling, rippleKey, onClick }: { dot: Dot; rippling: boolean; rippleKey: number; onClick: () => void }) {
  const fid = `dot-blur-${dot.id}`;
  return (
    <button
      type="button"
      aria-label={`Open ${dot.id} scent moment`}
      className={`absolute cursor-pointer bg-transparent border-0 p-0 ${dot.className}`}
      onClick={onClick}
    >
      {rippling && <RippleRing key={rippleKey} color={dot.color} />}
      <div className={`absolute ${dot.ellipse ? "inset-[-10%_-10.53%]" : "inset-[-10.53%]"}`}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={dot.ellipse ? "0 0 23 24" : "0 0 23 23"}>
          <g filter={`url(#${fid})`}>
            {dot.ellipse ? (
              <ellipse cx="11.5" cy="12" fill={dot.color} rx="9.5" ry="10" />
            ) : (
              <circle cx="11.5" cy="11.5" fill={dot.color} r="9.5" />
            )}
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height={dot.ellipse ? 24 : 23} id={fid} width="23" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur stdDeviation="1" />
            </filter>
          </defs>
        </svg>
      </div>
    </button>
  );
}

const innerVars = { "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties;

function ConnectorLines() {
  return (
    <>
      <div className="absolute h-[96px] left-[86px] top-[362px] w-[72px]">
        <div className="absolute inset-[-0.63%_-1.11%_-0.62%_-1.11%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 73.6 97.2">
            <path d="M0.8 0.6L72.8 96.6" stroke="#F3CFC4" strokeDasharray="4 4" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[44px] items-center justify-center left-[104px] top-[458px] w-[54px]" style={innerVars}>
        <div className="-rotate-90 flex-none">
          <div className="h-[54px] relative w-[44px]">
            <div className="absolute inset-[-1.17%_-1.76%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.5505 55.2633">
                <path d={svgPaths.p35dee940} stroke="#F3CFC4" strokeDasharray="4 4" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[82px] items-center justify-center left-[256px] top-[355px] w-[35px]" style={innerVars}>
        <div className="-rotate-90 flex-none">
          <div className="h-[35px] relative w-[82px]">
            <div className="absolute inset-[-2.63%_-0.48%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82.7851 36.8395">
                <path d={svgPaths.p11428800} stroke="#D9E3BE" strokeDasharray="4 4" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[80.699px] items-center justify-center left-[157.91px] top-[407.14px] w-[98.069px]" style={innerVars}>
        <div className="flex-none rotate-[146.99deg]">
          <div className="h-[35.059px] relative w-[94.17px]">
            <div className="absolute inset-[-2.67%_-0.37%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 94.868 36.9328">
                <path d={svgPaths.p2f3d90c0} stroke="#D9E3BE" strokeDasharray="4 4" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[63.793px] items-center justify-center left-[143.74px] top-[394.65px] w-[78.797px]" style={innerVars}>
        <div className="-scale-y-100 flex-none rotate-[146.99deg]">
          <div className="h-[26.007px] relative w-[77.069px]">
            <div className="absolute inset-[-3.64%_-0.41%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 77.7084 27.902">
                <path d={svgPaths.p12300680} stroke="#D9E3BE" strokeDasharray="4 4" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[62.865px] left-[102.69px] top-[502.21px] w-[36.138px]">
        <div className="absolute inset-[-0.79%_-2.4%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.8723 63.8616">
            <path d={svgPaths.p212d6a00} stroke="#F3CFC4" strokeDasharray="4 4" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[119.968px] items-center justify-center left-[159.27px] top-[526.04px] w-[116.303px]" style={innerVars}>
        <div className="flex-none rotate-[-143.86deg]">
          <div className="h-[92.955px] relative w-[76.132px]">
            <div className="absolute inset-[-0.68%_-1.02%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 77.6792 94.2225">
                <path d={svgPaths.p18388900} stroke="#CBD3E2" strokeDasharray="4 4" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[26.818px] items-center justify-center left-[220.75px] top-[621.49px] w-[85.305px]" style={innerVars}>
        <div className="flex-none rotate-[-88.45deg]">
          <div className="h-[84.67px] relative w-[24.53px]">
            <div className="absolute inset-[-0.33%_-3.92%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.451 85.227">
                <path d={svgPaths.p1226a200} stroke="#CBD3E2" strokeDasharray="4 4" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[78.012px] items-center justify-center left-[214.09px] top-[487.51px] w-[96.165px]" style={innerVars}>
        <div className="flex-none rotate-[153.18deg]">
          <div className="h-[44.242px] relative w-[85.389px]">
            <div className="absolute inset-[-2.01%_-0.54%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86.3089 46.0177">
                <path d={svgPaths.p2cb6c600} stroke="#CBD3E2" strokeDasharray="4 4" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const labelCls = "-translate-x-1/2 absolute t-label text-center whitespace-nowrap";

export default function Map() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeRipple, setActiveRipple] = useState<string | null>(null);
  const [rippleKey, setRippleKey] = useState(0);
  const openTimer = useRef<number | undefined>(undefined);

  useHideNav(panelOpen);

  // Ripple plays out fully; the card starts rising while the ring is still
  // expanding, so the tap and the sheet read as one gesture.
  function handleDotClick(id: string) {
    if (panelOpen) return;
    setActiveRipple(id);
    setRippleKey((k) => k + 1);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => setPanelOpen(true), 170);
    window.setTimeout(() => setActiveRipple((cur) => (cur === id ? null : cur)), 560);
  }

  function closePanel() {
    setPanelOpen(false);
  }

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanelOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panelOpen]);

  useEffect(() => () => window.clearTimeout(openTimer.current), []);

  return (
    <div className="bg-paper relative size-full overflow-hidden" data-name="map">
      <style>{`
        @keyframes map-ripple {
          0%   { transform: scale(1);   opacity: 0.9; }
          100% { transform: scale(3.2); opacity: 0; }
        }
      `}</style>

      <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.28, ease: "easeOut" }}>
        <ConnectorLines />

        {DOTS.slice(0, 7).map((dot) => (
          <MapDot key={dot.id} dot={dot} rippling={activeRipple === dot.id} rippleKey={rippleKey} onClick={() => handleDotClick(dot.id)} />
        ))}

        <p className={`${labelCls} left-[86.5px] top-[387px]`}>home</p>
        <Container8 />
        <Container9 />
        <Container10 />

        <MapDot dot={DOTS[7]} rippling={activeRipple === "grey"} rippleKey={rippleKey} onClick={() => handleDotClick("grey")} />

        <p className={`${labelCls} left-[292px] top-[382px]`}>ME</p>
        <p className={`${labelCls} left-[309px] top-[553px]`}>Evening</p>
        <Streak />
      </motion.div>

      <MaskGroup idPrefix="map" />
      <div className="absolute h-[30px] left-0 top-[171px] w-[402px]">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(247,242,234,0) 0%, var(--paper) 100%)" }} />
      </div>
      <YourJourney />
      <JourneyTabs />

      <AnimatePresence>
        {panelOpen && (
          <>
            {/* Backdrop fades with the sheet */}
            <motion.div
              key="backdrop"
              className="absolute inset-0 z-20 cursor-pointer"
              style={{ backgroundColor: "rgba(44,31,20,0.4)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closePanel}
            />
            {/* Sheet: drag down (or Esc, or tap outside) to dismiss */}
            <motion.div
              key="sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Scent memory"
              className="absolute bottom-0 left-0 w-full z-30 touch-none"
              style={{ height: 792 }}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 40, mass: 0.9 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.04, bottom: 0.7 }}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.y > 140 || info.velocity.y > 650) closePanel();
              }}
            >
              <div className="absolute top-[9px] left-1/2 -translate-x-1/2 z-10 h-[4px] w-[36px] rounded-full bg-[rgba(44,32,22,0.18)]" aria-hidden="true" />
              <DivIPhone16ProCard onBack={closePanel} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
