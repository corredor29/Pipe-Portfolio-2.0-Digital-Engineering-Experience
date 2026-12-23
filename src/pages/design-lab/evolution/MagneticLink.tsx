import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import type { ReactNode } from 'react';
export function MagneticLink({
  href,
  children,
  className = '',
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 24 });
  const springY = useSpring(y, { stiffness: 260, damping: 24 });
  function reset() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.a
      href={href}
      className={`bc-magnetic ${className}`}
      style={{ x: reduced ? 0 : springX, y: reduced ? 0 : springY }}
      onPointerMove={(event) => {
        if (
          reduced ||
          event.pointerType !== 'mouse' ||
          !matchMedia('(hover: hover) and (pointer: fine)').matches
        )
          return;
        const bounds = event.currentTarget.getBoundingClientRect();
        x.set(
          Math.max(
            -6,
            Math.min(
              6,
              (event.clientX - bounds.left - bounds.width / 2) * 0.08,
            ),
          ),
        );
        y.set(
          Math.max(
            -6,
            Math.min(
              6,
              (event.clientY - bounds.top - bounds.height / 2) * 0.08,
            ),
          ),
        );
      }}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </motion.a>
  );
}
