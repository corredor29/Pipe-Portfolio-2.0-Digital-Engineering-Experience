import { useTranslation } from 'react-i18next';
import { ProjectIndex } from '@/features/projects';
import { Page } from './Page';
export default function ProjectsPage() {
  const { t } = useTranslation('projects');
  return (
    <Page title={t('title')} description={t('description')}>
      <ProjectIndex />
    </Page>
  );
}
