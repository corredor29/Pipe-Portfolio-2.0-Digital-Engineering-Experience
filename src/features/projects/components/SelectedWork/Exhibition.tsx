import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
import { selectedProjects } from '../../data/selected-work.data';
import { ProjectMediaProvider } from '../ProjectMedia/ProjectMedia';
import { KodettoShowcase } from '../showcases/KodettoShowcase';
import { AutoTallerShowcase } from '../showcases/AutoTallerShowcase';
import { NexusOdontoShowcase } from '../showcases/NexusOdontoShowcase';
import { SmartInventoryShowcase } from '../showcases/SmartInventoryShowcase';
import { FlightManagerShowcase } from '../showcases/FlightManagerShowcase';
import '../../exhibition.css';
export default function Exhibition() {
  const { t } = useTranslation('exhibition');
  return (
    <div className="selected-work">
      <header className="work-introduction" data-nav-surface="ink">
        <div>
          <p className="work-kicker">SELECTED WORK / PIPE</p>
          <h2>
            ENGINEERED
            <br />
            TO MAKE
            <br />
            <span>A DIFFERENCE.</span>
          </h2>
        </div>
        <div className="work-intro-note">
          <span className="work-count">
            {String(selectedProjects.length).padStart(2, '0')}
          </span>
          <p>{t('intro')}</p>
          <a href="#work-kodetto">
            {t('begin')}
            <PipeArrow />
          </a>
        </div>
      </header>
      <ProjectMediaProvider>
        <KodettoShowcase />
        <AutoTallerShowcase />
        <NexusOdontoShowcase />
        <SmartInventoryShowcase />
        <FlightManagerShowcase />
      </ProjectMediaProvider>
      <footer className="work-exhibition-footer" data-nav-surface="ice">
        <span>{t('archiveLead')}</span>
        <Link to="/proyectos">
          {t('archiveAction')}
          <PipeArrow direction="up" />
        </Link>
      </footer>
    </div>
  );
}
