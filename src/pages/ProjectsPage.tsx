import { useTranslation } from 'react-i18next';
import { projects, ProjectCard } from '@/features/projects';
import { Section } from '@/shared/components/layout/Section';
import { SectionHeading } from '@/shared/components/layout/SectionHeading';
import { Page } from './Page';
export default function ProjectsPage() {
  const { t } = useTranslation('projects');
  return (
    <Page title={t('title')} description={t('description')}>
      <div className="project-list">
        {projects
          .filter((project) => !project.historical)
          .map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
      </div>
      <Section aria-labelledby="archive">
        <SectionHeading id="archive">{t('archive')}</SectionHeading>
        <div className="project-list">
          {projects
            .filter((project) => project.historical)
            .map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
        </div>
      </Section>
    </Page>
  );
}
