import { PipeArrow } from '../evolution/PipeArrow';
import type { FinalCopy } from './content';
export { ProjectSample } from '@/features/home/preview';
export function ProjectIndex({ copy }: { copy: FinalCopy }) {
  const items = [
    { name: 'Kodetto.Ai', href: '#fs-kodetto' },
    { name: 'AutoTallerManager', href: '#fs-autotaller' },
    { name: 'NexusOdonto', href: '/proyectos/nexusodonto' },
    { name: 'SmartInventory', href: '/proyectos/smartinventory' },
    { name: 'Gestor de vuelos', href: '/proyectos/gestor-de-vuelos' },
  ];
  return (
    <nav className="fs-project-index" aria-label={copy.indexLabel}>
      <div>
        <span>{copy.indexLabel}</span>
        <p>{copy.sampleNote}</p>
      </div>
      <ol>
        {items.map((item, index) => (
          <li key={item.name}>
            <a href={item.href}>
              <span className="fs-index-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{item.name}</span>
              <PipeArrow direction="up" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
