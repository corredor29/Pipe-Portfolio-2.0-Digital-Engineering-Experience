import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
export function Stagger({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView="visible"
      transition={{ staggerChildren: reduce ? 0 : 0.06 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}
