import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { transition } from '../transitions';
export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={reduce ? { duration: 0 } : transition}
    >
      {children}
    </motion.div>
  );
}
