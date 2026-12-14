import { useNavigate } from 'react-router';
import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { HomeDots } from '../flow/HomeDots';
import { useHideNav } from '../components/navState';
import svgPaths from '../../imports/svg-home';

// Home — greeting, the "Capture a new memory" orb, and a grid of summary cards.

const label = "t-label";

function ProfileButton() {
  return (
    <button type="button" aria-label="Profile" className="relative size-[30px] mt-[2px] bg-transparent border-0 p-0 cursor-pointer">
      <svg width="38" height="40" viewBox="0 -2 38 40" fill="none" className="absolute left-[-4px] top-[-4px]">
        <g filter="url(#home_profile_shadow)">
          <rect fill="url(#home_profile_grad)" fillOpacity="0.5" height="30" rx="15" width="30" x="4" y="2" />
          <rect height="29" rx="14.5" stroke="white" width="29" x="4.5" y="2.5" />
          <path d={svgPaths.p8c0c100} stroke="#2C1F14" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <filter id="home_profile_shadow" x="0" y="-2" width="38" height="40" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
            <feOffset dy="2" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.906 0 0 0 0 0.872 0 0 0 0 0.791 0 0 0 1 0" />
            <feBlend in2="BackgroundImageFix" result="effect1_dropShadow" />
            <feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
          </filter>
          <linearGradient id="home_profile_grad" x1="42.5" y1="0.5" x2="9" y2="25" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity="0.6" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
        </defs>
      </svg>
    </button>
  );
}

function CaptureOrb({ onClick, capturing, rotRef }: { onClick: () => void; capturing: boolean; rotRef: React.MutableRefObject<number> }) {
  const fade = { opacity: capturing ? 0 : 1, transition: { duration: 0.32 } };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={capturing}
      aria-label="Capture a new memory"
      className="home-orb absolute -translate-x-1/2 left-1/2 top-[148px] size-[258px] bg-transparent border-0 p-0 cursor-pointer"
    >
      {/* Inner circle: live dotted sphere (these dots become the next screen's sphere) */}
      <div className="absolute inset-[6%] rounded-full overflow-hidden transition-[background-color,box-shadow] duration-300" style={{ background: capturing ? 'transparent' : 'radial-gradient(circle at 50% 45%, #FBF1E3 0%, #F3E2CB 100%)', boxShadow: capturing ? 'none' : '0 18px 40px rgba(200,147,90,0.18)' }}>
        <HomeDots rotRef={rotRef} />
        <motion.div animate={fade} className="absolute inset-0 flex flex-col items-center justify-center gap-[8px]">
          <div className="home-breathe relative shrink-0 size-[52px]">
            <div className="absolute inset-[12.5%_8.33%]">
              <svg className="block size-full overflow-visible" fill="none" preserveAspectRatio="none" viewBox="0 0 43.1667 39.25">
                <path d={svgPaths.p14a48560} stroke="#2C1F14" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
              </svg>
            </div>
          </div>
          <div className="home-float t-voice-sm text-center" style={{ textShadow: "0 0 14px #FBF1E3, 0 0 6px #FBF1E3, 0 0 2px #FBF1E3" }}>
            <p className="m-0">Capture a</p>
            <p className="m-0">new memory</p>
          </div>
        </motion.div>
      </div>
    </button>
  );
}

const DOTS: [number, number, number, string][] = [
  [20, 20, 6, '#F1C2BC'], [35, 12, 5, '#CFAE52'], [50, 25, 7, '#D8D0E4'], [65, 15, 5, '#9DB27A'],
  [80, 28, 6, '#D9877D'], [95, 18, 5, '#8494B4'], [110, 30, 7, '#CFAE52'], [25, 40, 5, '#8494B4'],
  [42, 50, 6, '#F1C2BC'], [58, 42, 5, '#CFAE52'], [73, 55, 7, '#D8D0E4'], [88, 44, 5, '#9DB27A'],
  [103, 58, 6, '#D9877D'], [118, 48, 4, '#8494B4'], [15, 65, 5, '#CFAE52'], [32, 72, 6, '#F1C2BC'],
  [48, 68, 4, '#8494B4'], [63, 75, 5, '#CFAE52'], [78, 70, 6, '#D8D0E4'], [95, 76, 5, '#D9877D'],
  [112, 68, 7, '#9DB27A'],
];

const rise = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 260, damping: 28 } } };

function Cards() {
  const navigate = useNavigate();
  const card = 'relative rounded-[20px] h-[121px] bg-paper-2';
  const tap = 'transition-transform active:scale-[0.97] cursor-pointer text-left';
  return (
    <motion.div
      className="absolute px-[14px] flex flex-col gap-[10px] left-0 right-0 bottom-[84px] pointer-events-auto"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
    >
      <motion.div className="flex gap-[10px]" variants={rise}>
        {/* Daily Scents */}
        <div className={`${card} overflow-hidden flex-1`}>
          <p className="absolute top-[14px] left-[14px] t-label">Daily scents</p>
          <div className="absolute bottom-[14px] left-[14px]">
            <p className="t-display">4</p>
            <p className="t-caption">today</p>
          </div>
        </div>

        {/* Moments this week (oval) */}
        <button
          type="button"
          onClick={() => navigate('/moments')}
          className={`relative flex flex-col items-center justify-center shrink-0 w-[114px] h-[121px] rounded-[88px] border-0 bg-mem-honey ${tap}`}
        >
          <span className="t-display">5</span>
          <span className="t-caption text-center" style={{ color: 'var(--ink-2)' }}>moments<br />this week</span>
        </button>

        {/* People */}
        <div className={`${card} flex-1 p-[14px] flex flex-col justify-between`}>
          <div>
            <p className="t-heading">People</p>
            <p className="t-caption">2 people you invited</p>
          </div>
          <div className="flex items-center -ml-[3px]">
            <div className="size-[22px] rounded-full bg-[#CBD3E2] border border-solid border-paper-2 z-[3]" />
            <div className="size-[22px] rounded-full bg-[#F1C2BC] border border-solid border-paper-2 z-[2] -ml-[5px]" />
            <div className="size-[22px] rounded-full bg-mem-lilac border border-solid border-paper-2 z-[1] -ml-[5px] flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 9.5 9.42" fill="none">
                <path d="M7 3.5C7 5.157 5.657 6.5 4 6.5S1 5.157 1 3.5 2.343.5 4 .5 7 1.843 7 3.5ZM1 9C1 7.343 2.343 6 4 6s3 1.343 3 3" stroke="#6E5D4E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div className="flex gap-[10px]" variants={rise}>
        {/* Collection */}
        <button
          type="button"
          onClick={() => navigate('/collection')}
          className={`${card} overflow-hidden flex-1 ${tap}`}
        >
          <span className="absolute top-[14px] left-[14px] z-10 flex flex-col gap-[2px]">
            <span className="t-label">Your collection</span>
            <span className="t-caption">41 entries</span>
          </span>
          <span className="absolute right-[-10px] bottom-[-10px] w-[130px] h-[86px] rounded-[20px] overflow-hidden">
            <svg viewBox="0 0 130 86" fill="none" className="block w-full h-full" aria-hidden="true">
              {DOTS.map(([cx, cy, r, c], i) => (
                <circle key={i} cx={cx} cy={cy} r={r} fill={c} />
              ))}
            </svg>
          </span>
        </button>

        {/* Daily Practice */}
        <button
          type="button"
          onClick={() => navigate('/moments/all')}
          className={`${card} flex-1 p-[14px] flex flex-col justify-between ${tap}`}
        >
          <span className="flex flex-col">
            <span className="t-heading">Daily practice</span>
            <span className="t-caption mt-[2px]">Memories are waiting for you</span>
          </span>
          <span className="flex justify-end w-full">
            <span className="size-[32px] rounded-full bg-card flex items-center justify-center">
              <svg width="14" height="8" viewBox="0 0 13 3.33334" fill="none" className="overflow-visible">
                <path d={svgPaths.p1aab4500} stroke="#9C8878" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </button>
      </motion.div>
    </motion.div>
  );
}

function useToday() {
  const now = new Date();
  const h = now.getHours();
  const greeting = h < 5 ? 'Good night.' : h < 12 ? 'Good morning.' : h < 18 ? 'Good afternoon.' : 'Good evening.';
  const date = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  return { greeting, date };
}

export default function Home() {
  const navigate = useNavigate();
  const { greeting, date } = useToday();
  // Tap the orb: everything else steps aside and the background warms to the
  // next screen; then the orb's dots carry on as the "Close your eyes" sphere.
  const [capturing, setCapturing] = useState(false);
  const rotRef = useRef(0);
  useHideNav(capturing);
  const capture = () => {
    if (capturing) return;
    setCapturing(true);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(
      () => navigate('/capture/close-eyes', { state: { morph: true, fromHome: { rot: rotRef.current } } }),
      reduce ? 0 : 260,
    );
  };
  const away = { opacity: capturing ? 0 : 1, transition: { duration: 0.24 } };
  return (
    <div className="relative w-full h-full overflow-hidden bg-paper">
      <style>{`
        @keyframes home-breathe { 0%,100% { transform: scale(1); opacity: .7 } 50% { transform: scale(1.07); opacity: 1 } }
        @keyframes home-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .home-breathe { animation: home-breathe 6s ease-in-out infinite; }
        .home-float { animation: home-float 6s ease-in-out infinite; }
        .home-orb { transition: transform .35s cubic-bezier(0.22, 1, 0.36, 1); }
        .home-orb:active { transition-duration: .12s; }
        .home-orb:active { transform: scale(.97); }
        @media (prefers-reduced-motion: reduce) { .home-breathe, .home-float { animation: none; } }
      `}</style>

      {/* Date + greeting + profile */}
      <motion.div animate={away} className="absolute flex items-start justify-between left-[21px] right-[21px] top-[56px]">
        <div className="flex flex-col gap-[6px]">
          <p className={label}>{date}</p>
          <h1 className="t-display m-0">{greeting}</h1>
        </div>
        <ProfileButton />
      </motion.div>

      {/* The next screen's background, fading in under the orb */}
      <motion.div
        className="absolute inset-0 bg-paper pointer-events-none"
        initial={false}
        animate={{ opacity: capturing ? 1 : 0 }}
        transition={{ duration: 0.26, ease: 'easeOut' }}
      />

      <CaptureOrb onClick={capture} capturing={capturing} rotRef={rotRef} />

      <motion.p animate={away} className={`${label} absolute top-[420px] left-1/2 -translate-x-1/2 whitespace-nowrap`}>Tap to capture</motion.p>

      <motion.div animate={away} className="absolute inset-0 pointer-events-none">
        <Cards />
      </motion.div>
    </div>
  );
}
