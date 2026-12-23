import portrait from '@/assets/images/portada.jpeg';
import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Workflow,
  Cpu,
  Network,
  Plus,
} from 'lucide-react';
import { Link } from 'react-router';
import logo from '../assets/kodetto-logo.png';
const disciplines = [
  {
    id: 'interfaces',
    title: 'Interfaces',
    short: 'Web',
    text: 'El punto de encuentro entre las personas y el software.',
    icon: Code2,
  },
  {
    id: 'systems',
    title: 'Sistemas',
    short: 'Software',
    text: 'Estructura, lógica y datos trabajando en conjunto.',
    icon: Network,
  },
  {
    id: 'automation',
    title: 'Automatización',
    short: 'Flujos',
    text: 'Conectar procesos para convertir una intención en una acción.',
    icon: Workflow,
  },
  {
    id: 'ai',
    title: 'Inteligencia artificial',
    short: 'IA',
    text: 'Explorar nuevas formas de interactuar con la información.',
    icon: Cpu,
  },
] as const;
export function DigitalEngineering() {
  const [selected, setSelected] = useState(0);
  const discipline = disciplines[selected] || disciplines[0];
  const Icon = discipline.icon;
  return (
    <div className="concept-b">
      <header className="b-nav">
        <Link
          className="b-wordmark"
          to="/design-lab?concept=b"
          aria-label="Pipe, inicio de Digital Engineering"
        >
          <span aria-hidden="true">[</span>pipe<span aria-hidden="true">]</span>
        </Link>
        <span className="b-nav-caption">
          Felipe Corredor / Ingeniería digital
        </span>
        <nav aria-label="Navegación Digital Engineering">
          <a href="#b-system">
            Explorar sistema <Plus size={14} aria-hidden="true" />
          </a>
          <a href="#b-work">
            Proyectos <ArrowDown size={14} aria-hidden="true" />
          </a>
        </nav>
      </header>
      <main id="lab-main" tabIndex={-1}>
        <section className="b-hero" aria-labelledby="b-title">
          <div className="b-statement">
            <p className="b-kicker">
              <span aria-hidden="true" className="b-square" />
              Full Stack / Beyond Code
            </p>
            <h1 id="b-title">
              Pensar.
              <br />
              Conectar.
              <br />
              Construir.
            </h1>
            <div className="b-author">
              <img
                src={portrait}
                width={1024}
                height={1536}
                alt="Felipe Corredor"
              />
              <p className="b-intro">
                La creatividad plantea la pregunta.
                <br />
                La ingeniería construye la respuesta.
              </p>
            </div>
            <a href="#b-work" className="b-explore">
              Ver trabajo seleccionado{' '}
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="b-system" id="b-system">
            <div className="b-system-caption">
              <span>Mapa de disciplinas</span>
              <span>Interactivo / selecciona un nodo</span>
            </div>
            <div className="b-topology" data-active={selected}>
              <svg
                viewBox="0 0 600 480"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="b-connections"
              >
                <path d="M100 90H300V240H500V390H300V240H100V390M300 90V390M100 240H500M500 90V240" />
                <path
                  key={selected}
                  className="b-active-path"
                  d={
                    selected === 0
                      ? 'M100 90H300V240'
                      : selected === 1
                        ? 'M500 90V240H300'
                        : selected === 2
                          ? 'M100 390H300V240'
                          : 'M500 390H300V240'
                  }
                />
                <circle cx="300" cy="240" r="100" />
                <circle cx="300" cy="240" r="126" />
              </svg>
              <div className="b-system-core">
                <span className="b-core-symbol" aria-hidden="true">
                  <Icon strokeWidth={1} />
                </span>
                <span>pipe.engineering</span>
              </div>
              {disciplines.map((item, index) => {
                const NodeIcon = item.icon;
                return (
                  <button
                    className={`b-node b-node-${index}`}
                    type="button"
                    key={item.id}
                    aria-pressed={selected === index}
                    onClick={() => setSelected(index)}
                  >
                    <NodeIcon size={20} aria-hidden="true" />
                    <span>{item.short}</span>
                  </button>
                );
              })}
            </div>
            <div className="b-system-readout" role="status">
              <span className="b-readout-index">{discipline.short}</span>
              <div>
                <h2>{discipline.title}</h2>
                <p>{discipline.text}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="b-work" id="b-work" aria-labelledby="b-work-title">
          <div className="b-work-bridge">
            <span>De las conexiones a lo concreto</span>
            <span aria-hidden="true">↓</span>
          </div>
          <div className="b-project">
            <div className="b-project-title">
              <span>Proyecto seleccionado</span>
              <h2 id="b-work-title">Kodetto.Ai</h2>
              <p>
                Gestión e inteligencia artificial.
                <br />
                Una identidad que conecta ambas ideas.
              </p>
              <Link to="/proyectos/kodetto-ai">
                Abrir archivo del proyecto{' '}
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </div>
            <div className="b-project-visual">
              <div className="b-drawing-corners" aria-hidden="true">
                <Plus />
                <Plus />
              </div>
              <img
                src={logo}
                alt="Marca original de Kodetto.Ai"
                width={870}
                height={277}
                loading="lazy"
              />
              <div className="b-visual-legend">
                <span>Identidad original / Kodetto.Ai</span>
                <span>Case study en preparación</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
