import { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import portrait from '@/assets/images/portada1.jpeg';
import kodetto from '../assets/kodetto-brand.jpg';
import nexus from '@/assets/projects/nexusodonto.png';
import auto from '@/assets/projects/autotaller.png';
const works = [
  {
    name: 'Kodetto.Ai',
    category: 'Gestión / Inteligencia artificial',
    image: kodetto,
    slug: 'kodetto-ai',
    note: 'Identidad original. Caso de estudio en preparación.',
  },
  {
    name: 'NexusOdonto',
    category: 'Portal clínico / Frontend',
    image: nexus,
    slug: 'nexusodonto',
    note: 'Captura original conservada del portafolio.',
  },
  {
    name: 'AutoTallerManager',
    category: 'Aplicación empresarial / Full Stack',
    image: auto,
    slug: 'autotaller-manager',
    note: 'Captura original conservada del portafolio.',
  },
] as const;
export function IndependentStudio() {
  const [selected, setSelected] = useState(0);
  const work = works[selected] || works[0];
  return (
    <div className="concept-c">
      <aside className="c-rail" aria-label="Identidad">
        <span className="c-rail-mark" aria-hidden="true">
          p.
        </span>
        <span>Una mirada independiente</span>
        <a
          href="mailto:corredorsilvafelipe8@gmail.com"
          aria-label="Contactar a Felipe"
        >
          <ArrowUpRight aria-hidden="true" />
        </a>
      </aside>
      <div className="c-content">
        <header className="c-nav">
          <Link
            to="/design-lab?concept=c"
            className="c-wordmark"
            aria-label="Pipe, inicio de Independent Studio"
          >
            Pipe<span aria-hidden="true">↗</span>
          </Link>
          <span className="c-nav-descriptor">
            Software con intención.
            <br />
            Felipe Corredor, Full Stack.
          </span>
          <nav aria-label="Navegación Independent Studio">
            <a href="#c-work">Proyectos</a>
            <a href="mailto:corredorsilvafelipe8@gmail.com">
              Iniciemos una conversación{' '}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </nav>
        </header>
        <main id="lab-main" tabIndex={-1}>
          <section className="c-hero" aria-labelledby="c-title">
            <h1 id="c-title">
              Software,
              <br />
              con criterio.
            </h1>
            <div className="c-author">
              <img
                src={portrait}
                width={1024}
                height={1536}
                alt="Retrato de Felipe Corredor"
                fetchPriority="high"
              />
              <p>
                Una práctica personal entre ingeniería, diseño y nuevas
                posibilidades.
              </p>
            </div>
          </section>
          <section
            className="c-work"
            id="c-work"
            aria-labelledby="c-work-title"
          >
            <div className="c-index">
              <h2 id="c-work-title">
                Trabajo
                <br />
                seleccionado
              </h2>
              <div
                className="c-project-picker"
                role="group"
                aria-label="Seleccionar proyecto"
              >
                {works.map((item, index) => (
                  <button
                    type="button"
                    key={item.slug}
                    onClick={() => setSelected(index)}
                    aria-pressed={selected === index}
                  >
                    <span>{item.name}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <p className="c-index-note">
                Una selección abierta.
                <br />
                Una misma curiosidad.
              </p>
            </div>
            <div className="c-film" data-project={work.slug}>
              <Link
                className="c-film-image"
                to={`/proyectos/${work.slug}`}
                aria-label={`Explorar ${work.name}`}
              >
                <img
                  key={work.slug}
                  src={work.image}
                  alt={
                    work.name === 'Kodetto.Ai'
                      ? 'Identidad original de Kodetto.Ai'
                      : `Vista original de ${work.name}`
                  }
                  width={1536}
                  height={1024}
                />
                <span className="c-film-open">
                  Explorar proyecto <ArrowUpRight aria-hidden="true" />
                </span>
              </Link>
              <div className="c-film-caption" role="status">
                <div>
                  <h3>{work.name}</h3>
                  <p>{work.category}</p>
                </div>
                <span>{work.note}</span>
              </div>
            </div>
          </section>
          <section className="c-closing">
            <p>
              El siguiente proyecto
              <br />
              empieza con una conversación.
            </p>
            <a
              href="mailto:corredorsilvafelipe8@gmail.com"
              aria-label="Escribir a Felipe"
            >
              <ArrowUpRight strokeWidth={1} aria-hidden="true" />
            </a>
          </section>
        </main>
      </div>
    </div>
  );
}
