import { Fragment } from 'react';
import { projects } from '../data/projects.data';
import { World } from './World';
/** Kodetto y los ocho proyectos grandes. */
export function Worlds() {
  return (
    <div className="pf worlds">
      {projects
        .filter((project) => project.tier !== 'mini')
        .map((project, i) => (
          <Fragment key={project.id}>
            {/* Destino del salto: lo que viene después de Kodetto. */}
            {i === 1 && <div id="proyectos" />}
            <World project={project} heading="h2" />
          </Fragment>
        ))}
    </div>
  );
}
