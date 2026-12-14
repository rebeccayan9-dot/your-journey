import { useNavigate, useLocation } from 'react-router';
import { motion } from 'motion/react';

// Bottom tab bar (style from the combined Figma prototype's NavBar).
// Rendered once by the router layout, so it stays put while pages change.
const items = [
  { label: 'Home', icon: '⌂', path: '/home' },
  { label: 'Collection', icon: '◈', path: '/collection' },
  { label: 'Moments', icon: '◎', path: '/moments' },
  { label: 'Journey', icon: '◉', path: '/journey' },
];

export function Navigation({ hidden = false }: { hidden?: boolean }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isActive = (path: string) =>
    path === '/journey' || path === '/moments' ? pathname.startsWith(path) : pathname === path;

  return (
    <motion.nav
      initial={{ y: 80 }}
      animate={{ y: hidden ? 80 : 0 }}
      exit={{ y: 80 }}
      transition={{ type: 'spring', stiffness: 420, damping: 40 }}
      className="absolute bottom-0 left-0 right-0 h-[74px] flex items-center justify-center gap-[40px] py-[10px] z-[15] bg-[rgba(247,242,234,0.92)] border-t-[0.5px] border-solid border-line backdrop-blur-sm"
    >
      {items.map((item) => {
        const active = isActive(item.path);
        return (
          <button
            key={item.path}
            type="button"
            onClick={() => !active && navigate(item.path)}
            aria-current={active ? 'page' : undefined}
            className="relative flex flex-col items-center gap-[3px] py-[4px] px-[2px] bg-transparent border-0 cursor-pointer transition-transform duration-150 active:scale-90"
          >
            <span className="text-[17px] leading-[25.5px] text-ink transition-opacity duration-200" style={{ opacity: active ? 1 : 0.35 }}>
              {item.icon}
            </span>
            <span
              className="font-ui font-medium text-[10px] tracking-[0.04em] leading-[15px] transition-colors duration-200"
              style={{ color: active ? 'var(--ink)' : 'var(--ink-3)' }}
            >
              {item.label}
            </span>
            {active && (
              <motion.span
                layoutId="nav-dot"
                className="absolute -bottom-[5px] left-1/2 -ml-[2px] size-[4px] rounded-full bg-ink"
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
              />
            )}
          </button>
        );
      })}
    </motion.nav>
  );
}
