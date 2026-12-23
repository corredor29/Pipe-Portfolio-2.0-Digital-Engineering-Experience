import { Shot } from './Screens';
import { useLocalized } from './useLocalized';
import type { Project } from '../types/project.types';
export function Phones({ project }: { project: Project }) {
  const tr = useLocalized();
  return (
    <div className="w-phones">
      {project.shots.map((shot) => (
        <figure key={shot.src}>
          <div className="w-phone">
            <Shot shot={shot} />
          </div>
          {shot.label && <figcaption>{tr(shot.label)}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
