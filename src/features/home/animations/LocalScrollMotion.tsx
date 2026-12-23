import { useEffect, type RefObject } from 'react';
import { useScroll, useMotionValueEvent, useTransform } from 'motion/react';
export default function LocalScrollMotion({
  target,
  kind,
}: {
  target: RefObject<HTMLElement | null>;
  kind: 'portrait' | 'bridge';
}) {
  const { scrollYProgress } = useScroll({
    target,
    offset:
      kind === 'portrait'
        ? ['start start', 'end start']
        : ['start end', 'end center'],
  });
  const shift = useTransform(scrollYProgress, [0, 1], ['0px', '-16px']);
  const mask = useTransform(
    scrollYProgress,
    [0, 1],
    [
      'polygon(0 100%,100% 62%,100% 100%,0 100%)',
      'polygon(0 0,100% 0,100% 100%,0 100%)',
    ],
  );
  useMotionValueEvent(shift, 'change', (value) => {
    if (kind === 'portrait')
      target.current?.style.setProperty('--portrait-shift', value);
  });
  useMotionValueEvent(mask, 'change', (value) => {
    if (kind === 'bridge')
      target.current?.style.setProperty('--bridge-mask', value);
  });
  useEffect(() => {
    const element = target.current;
    return () => {
      element?.style.removeProperty('--portrait-shift');
      element?.style.removeProperty('--bridge-mask');
    };
  }, [target]);
  return null;
}
