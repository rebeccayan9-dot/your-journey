import { createMemoryRouter, Navigate, useLocation, useNavigationType, useOutlet } from "react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Navigation } from "./components/Navigation";
import { NavHiddenContext } from "./components/navState";
import Home from "./screens/Home";
import JourneyMap from "./screens/JourneyMap";
import ScentDetail from "./screens/ScentDetail";
import { flowRoutes } from "./flow/routes";
import { JourneyWeeklyTab, JourneyInsightTab } from "./flow/JourneyTabs2";

type PageCtx = { isStep: boolean; morph: boolean; back: boolean };
const spring = { x: { type: "spring" as const, stiffness: 340, damping: 36 } };
const pageVariants = {
  enter: (c: PageCtx) => (c.morph ? { opacity: 1, x: 0 } : c.isStep ? { x: c.back ? -56 : 56, opacity: 0 } : { opacity: 0 }),
  show: (c: PageCtx) => ({ x: 0, opacity: 1, transition: { ...spring, opacity: { duration: c.isStep ? 0.24 : 0.18, ease: "easeOut" as const } } }),
  leave: (c: PageCtx) =>
    c.morph ? { opacity: 0, transition: { duration: 0 } } : c.isStep ? { x: c.back ? 28 : -28, opacity: 0, transition: { ...spring, opacity: { duration: 0.24 } } } : { opacity: 0, transition: { duration: 0.18 } },
};

const TAB_SCREENS = ["/home", "/collection", "/moments", "/moments/all", "/journey/map", "/journey/weekly", "/journey/insight", "/capture/confirm"];
const JOURNEY_TABS = ["/journey/map", "/journey/weekly", "/journey/insight"];

// Step screens slide in from the right; tab screens cross-fade. The Journey
// tabs share one page so their header stays still and only the content changes.
// The tab bar lives outside the page transition, so it never flickers.
function RootLayout() {
  const location = useLocation();
  const { pathname } = location;
  const outlet = useOutlet();
  const [navHidden, setNavHidden] = useState(false);
  const isStep = pathname.startsWith("/capture") || pathname.startsWith("/journey/report") || pathname.startsWith("/journey/history");
  const pageKey = JOURNEY_TABS.includes(pathname) ? "journey" : pathname;
  // going back plays the step slide in reverse, and never replays a morph entrance
  const back = useNavigationType() === "POP";
  const morph = !back && !!(location.state as { morph?: boolean } | null)?.morph;
  const ctx = { isStep, morph, back };
  const showNav = TAB_SCREENS.includes(pathname);

  return (
    <NavHiddenContext.Provider value={setNavHidden}>
      <AnimatePresence mode="popLayout" initial={false} custom={ctx}>
        <motion.div
          key={pageKey}
          className="absolute inset-0"
          custom={ctx}
          variants={pageVariants}
          initial="enter"
          animate="show"
          exit="leave"
        >
          {outlet}
        </motion.div>
      </AnimatePresence>
      <AnimatePresence initial={false}>{showNav && <Navigation key="nav" hidden={navHidden} />}</AnimatePresence>
    </NavHiddenContext.Provider>
  );
}

// In-memory routing so the prototype works when hosted as a single static page.
export const router = createMemoryRouter(
  [
    {
      path: "/",
      Component: RootLayout,
      children: [
        { index: true, element: <Navigate to="/home" replace /> },
        { path: "home", element: <Home /> },
        ...flowRoutes,
        { path: "journey", element: <Navigate to="/journey/map" replace /> },
        { path: "journey/map", element: <JourneyMap /> },
        { path: "journey/weekly", element: <JourneyWeeklyTab /> },
        { path: "journey/insight", element: <JourneyInsightTab /> },
        { path: "scent/:id", element: <ScentDetail /> },
        { path: "*", element: <Navigate to="/home" replace /> },
      ],
    },
  ],
  { initialEntries: ["/home"] },
);

// lets the screenshot checks jump straight to a screen
(window as unknown as { __go?: (p: string) => void }).__go = (p: string) => void router.navigate(p);
