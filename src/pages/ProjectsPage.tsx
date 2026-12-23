import { useTranslation } from 'react-i18next';
import { ProjectsDirectory } from '@/features/projects';
import { Page } from './Page';
export default function ProjectsPage() {
  const { t } = useTranslation('projects');
  return (
    <div className="projects-index-page">
      <Page title={t('title')} description={t('description')}>
        <ProjectsDirectory />
      </Page>
    </div>
  );
}
