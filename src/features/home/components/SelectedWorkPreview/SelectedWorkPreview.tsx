import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { FlagshipProject } from './FlagshipProject';
import { ProjectSample } from './ProjectSample';
import type { ProjectPreviewCopy } from '../../data/signature.types';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
export function SelectedWorkPreview() {
  const { t } = useTranslation('signature');
  const copy: ProjectPreviewCopy = {
    autoAlt: t('autoAlt'),
    mediaLabel: t('mediaLabel'),
    productLead: t('productLead'),
    publicLabel: t('publicLabel'),
    mobileAlt: t('mobileAlt'),
    desktopAlt: t('desktopAlt'),
    mobile: t('mobile'),
    desktop: t('desktop'),
    chooseView: t('chooseView'),
    sourceNote: t('sourceNote'),
    productText: t('productText'),
    participation: t('participation'),
    projectRole: t('projectRole'),
    technologies: t('technologies'),
    projectLink: t('projectLink'),
    caseNote: t('caseNote'),
    secondLabel: t('secondLabel'),
    secondLead: t('secondLead'),
    secondText: t('secondText'),
    secondLink: t('secondLink'),
  };
  return (
    <>
      <FlagshipProject copy={copy} />
      <ProjectSample copy={copy} />
      <div className="signature-preview-end" data-nav-surface="ice">
        <span>{t('sampleNote')}</span>
        <Link to="/proyectos">
          {t('allProjects')}
          <PipeArrow direction="up" />
        </Link>
      </div>
    </>
  );
}
