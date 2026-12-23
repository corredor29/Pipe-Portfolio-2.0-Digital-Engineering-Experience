import { useEffect, useState } from 'react';
let landed = false;
/** Solo al llegar por primera vez arriba del todo: ni al recargar ni al volver. */
function isFreshLanding(): boolean {
  if (landed || window.location.hash || window.scrollY > 0) return false;
  const [entry] = performance.getEntriesByType?.('navigation') ?? [];
  return (
    (entry as PerformanceNavigationTiming | undefined)?.type === 'navigate'
  );
}
/**
 * Falso hasta que el navegador pinta lo primero de la página. En cualquier otra
 * visita es verdadero desde el inicio, para no perder la posición.
 */
export function useAfterFirstPaint(): boolean {
  const [painted, setPainted] = useState(() => !isFreshLanding());
  useEffect(() => {
    landed = true;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setPainted(true));
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return painted;
}
