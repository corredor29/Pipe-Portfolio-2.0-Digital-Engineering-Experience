import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { reveal } from '../presets';
import { transition } from '../transitions';
export function Reveal({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView="visible"
      variants={reduce ? {} : reveal}
      transition={reduce ? { duration: 0 } : transition}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}
