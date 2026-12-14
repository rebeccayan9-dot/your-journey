import { useNavigate, useLocation } from 'react-router';
import { motion } from 'motion/react';

const tabs = [
  { label: 'My Map', path: '/journey/map' },
  { label: 'Weekly', path: '/journey/weekly' },
  { label: 'Insight', path: '/journey/insight' },
];

// Segmented control; the filled pill slides to the active tab.
export function JourneyTabs() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div
      role="tablist"
      aria-label="Journey views"
      className="-translate-x-1/2 absolute left-1/2 top-[253px] w-[281px] h-[43px] bg-paper-2 rounded-[22px] flex items-center p-[2px] z-20"
    >
      {tabs.map((tab) => {
        const active = pathname === tab.path;
        return (
          <button
            key={tab.path}
            role="tab"
            aria-selected={active}
            onClick={() => !active && navigate(tab.path)}
            className="relative flex-1 h-full flex items-center justify-center rounded-[20px] cursor-pointer border-none outline-none bg-transparent text-[14px] font-medium font-ui"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            {active && (
              <motion.span
                layoutId="journey-tab-pill"
                className="absolute inset-0 rounded-[20px] bg-honey"
                transition={{ type: 'spring', stiffness: 480, damping: 38 }}
              />
            )}
            <span className="relative transition-colors duration-200" style={{ color: active ? '#fff' : 'var(--ink-2)' }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
