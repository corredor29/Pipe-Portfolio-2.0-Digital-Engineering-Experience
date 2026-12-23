import type { CSSProperties } from 'react';
import { TECH, inkOn, type Tech } from './tech.data';
import './tech.css';
export const ballStyle = (tech: Tech) =>
  ({ '--c': tech.color, '--on-c': inkOn(tech.color) }) as CSSProperties;
export function BallFace({ tech }: { tech: Tech }) {
  return (
    <>
      {tech.path && (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={tech.path} />
        </svg>
      )}
      {tech.ring && (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect
            x="2"
            y="6.5"
            width="20"
            height="11"
            rx="5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      )}
      {tech.label}
    </>
  );
}
export function Ball({ name }: { name: string }) {
  const tech = TECH.find((entry) => entry.name === name) ?? {
    name,
    label: name.slice(0, 3),
    color: '#3b6a94',
    scale: 1,
  };
  return (
    <span className="ball on" title={name} style={ballStyle(tech)}>
      <BallFace tech={tech} />
    </span>
  );
}
