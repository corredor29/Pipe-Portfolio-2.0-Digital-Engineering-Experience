import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { languageOf } from '@/shared/types/content';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
import { selectedProjects } from '../../data/selected-work.data';
import { exhibitionMedia } from '../../data/exhibition-media';
import { ProjectArchive } from '../ProjectArchive/ProjectArchive';
import '../../exhibition.css';
const thumbnails = [
  exhibitionMedia.kodettoDesktop,
  exhibitionMedia.auto,
  exhibitionMedia.nexus,
  exhibitionMedia.smart,
  null,
];
const categoryKeys = [
  'flagship',
  'business',
  'healthcare',
  'commerce',
  'architecture',
];
export function ProjectsDirectory() {
  const { t, i18n } = useTranslation('exhibition');
  const lang = languageOf(i18n.resolvedLanguage || 'es');
  return (
    <div className="project-directory">
      <p className="work-directory-intro">{t('directoryIntro')}</p>
      <section aria-labelledby="directory-selected">
        <div className="work-directory-heading">
          <h2 id="directory-selected">{t('selection')}</h2>
          <span>01—05</span>
        </div>
        <ol className="work-directory-list">
          {selectedProjects.map((p, index) => {
            const image = thumbnails[index];
            return (
              <li key={p.slug}>
                <span className="work-directory-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="work-directory-description">
                  <p>{t(categoryKeys[index] || 'selectedLabel')}</p>
                  <h3>
                    <Link to={`/proyectos/${p.slug}`}>
                      {p.name}
                      <PipeArrow direction="up" />
                    </Link>
                  </h3>
                  <p>{p.summary[lang]}</p>
                  <span>{p.technologies.slice(0, 4).join(' / ')}</span>
                  {p.repositories.length > 0 && (
                    <details className="work-repositories">
                      <summary>{t('repositories')}</summary>
                      <ul>
                        {p.repositories.map((repo) => (
                          <li key={repo.url}>
                            <a href={repo.url} target="_blank" rel="noreferrer">
                              {repo.label}
                              <PipeArrow direction="up" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
                {image ? (
                  <div className="work-directory-thumbnail">
                    <img
                      src={image.src}
                      srcSet={image.srcSet}
                      sizes="(max-width:672px) 40vw, 280px"
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      decoding="async"
                      alt=""
                    />
                  </div>
                ) : (
                  <span className="work-directory-console" aria-hidden="true">
                    C#
                    <br />
                    CLI / SYSTEM
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </section>
      <ProjectArchive />
    </div>
  );
}
