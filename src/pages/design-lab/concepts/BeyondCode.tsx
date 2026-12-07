import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Aperture } from 'lucide-react';
import { Link } from 'react-router';
import portrait from '@/assets/images/felipe-glasses-cutout-hero.png';
import logo from '../assets/kodetto-logo.png';
export function BeyondCode() {
  const [color, setColor] = useState(false);
  return (
    <div className="concept-a">
      <header className="a-nav">
        <Link
          to="/design-lab?concept=a"
          aria-label="Pipe, inicio de Beyond Code"
          className="a-wordmark"
        >
          pipe<span aria-hidden="true">✳</span>
        </Link>
        <p>
          Felipe Corredor
          <br />
          Full Stack Developer
        </p>
        <nav aria-label="Navegación Beyond Code">
          <a href="#a-work">Trabajo</a>
          <a href="/sobre-mi">Sobre mí</a>
          <a href="mailto:corredorsilvafelipe8@gmail.com">
            Hablemos <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </nav>
      </header>
      <main id="lab-main" tabIndex={-1}>
        <section className="a-hero" aria-labelledby="a-title">
          <h1 id="a-title">
            <span>BEYOND</span>
            <span>
              CODE<span className="a-period">.</span>
            </span>
          </h1>
          <figure className={`a-portrait ${color ? 'is-color' : ''}`}>
            <img
              src={portrait}
              alt="Felipe Corredor con gafas y camisa blanca"
              width={1200}
              height={1600}
              fetchPriority="high"
            />
            <figcaption>
              <span>La persona detrás del código.</span>
              <button
                type="button"
                onClick={() => setColor(!color)}
                aria-pressed={color}
                aria-label="Retrato en color"
              >
                <Aperture size={18} aria-hidden="true" />
                <span>{color ? 'Color' : 'Monocromo'}</span>
              </button>
            </figcaption>
          </figure>
          <div className="a-intro">
            <p>
              No solo código.
              <br />
              Una forma de pensar,
              <br />
              conectar y construir.
            </p>
            <span>Software, automatización e inteligencia artificial.</span>
          </div>
          <a className="a-work-link" href="#a-work">
            Explora mi trabajo
            <ArrowDownRight aria-hidden="true" />
          </a>
        </section>
        <section className="a-work" id="a-work" aria-labelledby="a-work-title">
          <div className="a-work-heading">
            <span>Trabajo seleccionado</span>
            <h2 id="a-work-title">Ideas que toman forma.</h2>
          </div>
          <div className="a-project">
            <div className="a-project-copy">
              <span className="a-project-type">
                Software & inteligencia artificial
              </span>
              <h3>Kodetto.Ai</h3>
              <p>
                Una plataforma de gestión y academia de IA. Una primera mirada a
                su identidad.
              </p>
              <Link to="/proyectos/kodetto-ai">
                Explorar el proyecto <ArrowUpRight aria-hidden="true" />
              </Link>
              <small>
                Material de marca original. Caso de estudio en preparación.
              </small>
            </div>
            <div className="a-brand-stage">
              <span className="a-stage-label">Del concepto al software.</span>
              <img
                src={logo}
                alt="Identidad original de Kodetto.Ai, con su mascota Ketto"
                width={870}
                height={277}
                loading="lazy"
              />
              <span className="a-stage-signature">
                Kodetto.Ai / Archivo visual
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
