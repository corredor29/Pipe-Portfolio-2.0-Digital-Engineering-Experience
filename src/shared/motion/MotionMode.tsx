import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
interface MotionMode {
  /** Sin 3D ni animaciones. */
  still: boolean;
  /** Este equipo no puede mostrar el 3D: no se ofrece activarlo. */
  locked: boolean;
  setStill(still: boolean): void;
  lock(): void;
}
const KEY = 'portfolio-motion';
const QUERY = '(prefers-reduced-motion: reduce)';
const Context = createContext<MotionMode>({
  still: true,
  locked: true,
  setStill: () => {},
  lock: () => {},
});
function savesData(): boolean {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  return connection?.saveData === true;
}
function hasWebGL(): boolean {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}
function storedChoice(): boolean | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'off' ? true : value === 'on' ? false : null;
  } catch {
    return null;
  }
}
function subscribe(notify: () => void) {
  const query = matchMedia(QUERY);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
}
export function MotionModeProvider({ children }: { children: ReactNode }) {
  const system = useSyncExternalStore(
    subscribe,
    () => matchMedia(QUERY).matches,
  );
  const [choice, setChoice] = useState(storedChoice);
  const [locked, setLocked] = useState(() => savesData() || !hasWebGL());
  const still = locked || (choice ?? system);
  useEffect(() => {
    document.documentElement.dataset.still = String(still);
  }, [still]);
  const value = useMemo<MotionMode>(
    () => ({
      still,
      locked,
      lock: () => setLocked(true),
      setStill: (next) => {
        setChoice(next);
        try {
          localStorage.setItem(KEY, next ? 'off' : 'on');
        } catch {
          /* La elección vale para esta visita. */
        }
      },
    }),
    [still, locked],
  );
  return <Context value={value}>{children}</Context>;
}
export const useMotionMode = () => useContext(Context);
