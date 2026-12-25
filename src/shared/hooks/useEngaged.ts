import { useEffect, useState } from 'react';

const SIGNS = ['scroll', 'pointerdown', 'keydown', 'touchstart'] as const;
let engaged = false;
let terminal = false;

/** ¿Se pulsó Ctrl+K antes de que llegara la terminal? Solo responde sí una vez. */
export function askedForTerminal(): boolean {
  const asked = terminal;
  terminal = false;
  return asked;
}

/** Solo para las pruebas. */
export function resetEngaged() {
  engaged = false;
  terminal = false;
}

/**
 * Falso hasta que el visitante hace algo (o pasan unos segundos). Lo que no
 * hace falta para ver la página se descarga entonces, no en la primera carga.
 */
export function useEngaged(): boolean {
  // Quien llega a un ancla quiere ese contenido ya.
  const [is, setIs] = useState(() => engaged || window.location.hash !== '');
  useEffect(() => {
    if (is) return;
    const go = (event?: Event) => {
      if (
        event instanceof KeyboardEvent &&
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault();
        terminal = true;
      }
      engaged = true;
      setIs(true);
      stop();
    };
    const timer = setTimeout(go, 6000);
    const stop = () => {
      clearTimeout(timer);
      for (const sign of SIGNS) window.removeEventListener(sign, go);
    };
    for (const sign of SIGNS)
      window.addEventListener(sign, go, { passive: sign !== 'keydown' });
    return stop;
  }, [is]);
  return is;
}
