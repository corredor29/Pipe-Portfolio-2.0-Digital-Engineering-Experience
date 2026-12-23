import type { ReactNode } from 'react';
/** Fundido de entrada. Es CSS: no hace falta una librería para esto. */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
