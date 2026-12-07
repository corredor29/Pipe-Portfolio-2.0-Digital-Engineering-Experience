import { useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { findProject, ProjectDetail } from '@/features/projects';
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
    <Page title={project.name} description={project.seo[language].description}>
      <ProjectDetail project={project} />
    </Page>
  );
}
