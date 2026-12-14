import { createContext, useContext, useEffect } from 'react';

// Lets a screen tuck the tab bar away while a sheet covers it.
export const NavHiddenContext = createContext<(hidden: boolean) => void>(() => {});

export function useHideNav(hidden: boolean) {
  const setHidden = useContext(NavHiddenContext);
  useEffect(() => {
    setHidden(hidden);
    return () => setHidden(false);
  }, [hidden, setHidden]);
}
