import { useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { findProject, ProjectPage } from '@/features/projects';
import { languageOf } from '@/shared/types/content';
import NotFoundPage from './NotFoundPage';
import { Page } from './Page';
export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { i18n } = useTranslation();
  const project = findProject(slug || '');
  if (!project) return <NotFoundPage />;
  const language = languageOf(i18n.resolvedLanguage || 'es');
  return (
    <Page
      bare
      title={project.name[language]}
      description={project.seo[language].description}
    >
      <ProjectPage key={project.id} project={project} />
    </Page>
  );
}
