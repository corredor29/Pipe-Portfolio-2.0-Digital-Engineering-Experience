import { useTranslation } from 'react-i18next';
import {
  exhibitionProject,
  flightExcerpt,
} from '../../data/selected-work.data';
import { ProjectHeading } from '../ProjectShowcase/ProjectHeading';
import { ProjectMetadata } from '../ProjectMetadata/ProjectMetadata';
export function FlightManagerShowcase() {
  const { t } = useTranslation('exhibition');
  const project = exhibitionProject('gestor-de-vuelos');
  return (
    <article
      id="work-flights"
      className="project-exhibition work-flight"
      data-project={project.slug}
      data-nav-surface="ink"
      aria-labelledby={`title-${project.slug}`}
    >
      <ProjectHeading project={project} number="05" category="architecture" />
      <div className="work-flight-layout">
        <div>
          <p className="work-display-copy">{t('flightLead')}</p>
          <figure className="work-flight-flow">
            <figcaption>{t('flightDiagram')}</figcaption>
            <ol>
              <li>
                <span>UI</span>Spectre.Console
              </li>
              <li>
                <span>APPLICATION</span>Services / UseCases
              </li>
              <li>
                <span>DOMAIN</span>Rules / Ports
              </li>
              <li>
                <span>INFRASTRUCTURE</span>EF Core / MySQL
              </li>
            </ol>
            <p>{t('flightArchitecture')}</p>
          </figure>
        </div>
        <figure className="work-code-evidence">
          <figcaption>IFlightsOperationalService.cs</figcaption>
          <pre>
            <code>{flightExcerpt}</code>
          </pre>
          <p>{t('flightSource')}</p>
        </figure>
      </div>
      <p className="work-flight-rules">{t('flightRules')}</p>
      <ProjectMetadata project={project} />
    </article>
  );
}
