import { projects } from '../data/projects.data';
import { World } from './World';
/** Kodetto y los ocho proyectos grandes. */
export function Worlds() {
  return (
    <div className="pf worlds">
      {projects
        .filter((project) => project.tier !== 'mini')
        .map((project) => (
          <World key={project.id} project={project} heading="h2" />
        ))}
    </div>
  );
}
