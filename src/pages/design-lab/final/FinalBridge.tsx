import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { PipeArrow } from '../evolution/PipeArrow';
import { useMediaQuery } from './useMediaQuery';
import type { FinalCopy } from './content';
function Artwork({
  copy,
  clip,
}: {
  copy: FinalCopy;
  clip: string | MotionValue<string>;
}) {
  return (
    <>
      <div className="fs-bridge-inner bc-grid">
        <span>01 / {copy.selected}</span>
        <h2>{copy.bridgeLine}</h2>
        <PipeArrow />
      </div>
      <motion.div
        className="fs-bridge-ink"
        style={{ clipPath: clip }}
        aria-hidden="true"
      >
        <div className="fs-bridge-inner bc-grid">
          <span>01 / {copy.selected}</span>
          <div className="fs-bridge-duplicate">{copy.bridgeLine}</div>
          <PipeArrow />
        </div>
      </motion.div>
    </>
  );
}
function ScrollingBridge({ copy }: { copy: FinalCopy }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end center'],
  });
  const clip = useTransform(
    scrollYProgress,
    [0, 1],
    [
      'polygon(0 100%,100% 62%,100% 100%,0 100%)',
      'polygon(0 0,100% 0,100% 100%,0 100%)',
    ],
  );
  return (
    <div className="fs-bridge" ref={ref}>
      <Artwork copy={copy} clip={clip} />
    </div>
  );
}
export function FinalBridge({
  copy,
  essential,
}: {
  copy: FinalCopy;
  essential: boolean;
}) {
  const reduced = useReducedMotion();
  const fine = useMediaQuery('(hover:hover) and (pointer:fine)');
  return fine && !reduced && !essential ? (
    <ScrollingBridge copy={copy} />
  ) : (
    <div className="fs-bridge fs-bridge-static">
      <Artwork copy={copy} clip="polygon(0 0,100% 0,100% 100%,0 100%)" />
    </div>
  );
}
