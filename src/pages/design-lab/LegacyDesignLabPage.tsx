import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { BeyondCode } from './concepts/BeyondCode';
import { DigitalEngineering } from './concepts/DigitalEngineering';
import { IndependentStudio } from './concepts/IndependentStudio';
import './design-lab.css';
const concepts = [
  { id: 'a', name: 'Beyond Code' },
  { id: 'b', name: 'Digital Engineering' },
  { id: 'c', name: 'Independent Studio' },
] as const;
export default function LegacyDesignLabPage() {
  const [params] = useSearchParams();
  const value = params.get('concept');
  const active = value === 'b' || value === 'c' ? value : 'a';
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [active]);
  return (
    <div className="design-lab" data-concept={active} lang="es">
      <title>{`Pipe / ${concepts.find((concept) => concept.id === active)?.name} / Design lab`}</title>
      <meta name="robots" content="noindex, nofollow" />
      <a href="#lab-main" className="lab-skip">
        Saltar a la propuesta
      </a>
      <div className="lab-toolbar">
        <Link to="/" className="lab-home">
          Pipe <span>/ Design lab</span>
        </Link>
        <nav aria-label="Propuestas creativas">
          {concepts.map((concept) => (
            <Link
              key={concept.id}
              aria-label={`${concept.id.toUpperCase()} / ${concept.name}`}
              to={`?concept=${concept.id}`}
              aria-current={active === concept.id ? 'page' : undefined}
            >
              <span>{concept.id.toUpperCase()}</span>
              <span className="lab-concept-name">{concept.name}</span>
            </Link>
          ))}
        </nav>
        <span className="lab-development">Archivo 2.1</span>
      </div>
      <div key={active}>
        {active === 'a' ? (
          <BeyondCode />
        ) : active === 'b' ? (
          <DigitalEngineering />
        ) : (
          <IndependentStudio />
        )}
      </div>
      <footer className="lab-colophon">
        <p>
          Una exploración de dirección artística. Ninguna propuesta está
          elegida.
        </p>
        <a href="mailto:corredorsilvafelipe8@gmail.com">
          Conversar con Felipe <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}
