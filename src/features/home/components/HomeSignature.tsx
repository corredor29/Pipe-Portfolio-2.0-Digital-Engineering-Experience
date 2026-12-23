import { useState, type ReactNode } from 'react';
import { Hero } from './Hero/Hero';
import { HeroTransition } from './HeroTransition/HeroTransition';
import '@/styles/signature-foundation.css';
import '@/styles/signature.css';
import '@/styles/production-home.css';
export function HomeSignature({ children }: { children: ReactNode }) {
  const [essential, setEssential] = useState(false);
  return (
    <div
      className="bc-lab fs-lab production-home"
      data-motion={essential ? 'essential' : 'full'}
    >
      <Hero
        essential={essential}
        onEssential={() => setEssential(!essential)}
      />
      <section className="fs-work" id="selected-work" tabIndex={-1}>
        <HeroTransition essential={essential} />
        {children}
      </section>
    </div>
  );
}
