import { Fragment } from 'react';
import { Ride } from '@/features/ride';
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
            {(project.id === 'smart' ||
              project.id === 'nexus' ||
              project.id === 'pingpong') && <Ride id={project.id} />}
            <World
              project={project}
              heading="h2"
              ridden={project.id === 'smart'}
            />
          </Fragment>
        ))}
    </div>
  );
}
