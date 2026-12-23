import type { ReactNode } from 'react';
import { HeroFoot } from './HeroFoot';
import { HeroTitle } from './HeroTitle';
import { Portrait } from './Portrait';
import './stage.css';
export function StillStage({ children }: { children?: ReactNode }) {
  return (
    <div className="pf still" data-nav-surface="ink">
      <section className="still-hero">
        <div className="disc" />
        <HeroTitle />
        <Portrait />
        <HeroFoot still />
      </section>
      {children}
    </div>
  );
}
