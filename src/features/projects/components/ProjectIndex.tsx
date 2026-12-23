import { Link } from 'react-router';
import { projects } from '../data/projects.data';
import { useLocalized } from '../worlds/useLocalized';
import './project-index.css';
export function ProjectIndex() {
  const tr = useLocalized();
  return (
    <ul className="project-index">
      {projects.map((project) => (
        <li key={project.id} data-project={project.id}>
          <Link to={`/proyectos/${project.slug}`}>{tr(project.name)}</Link>
          <p>{tr(project.what)}</p>
          <p>{project.technologies.join(', ')}</p>
        </li>
      ))}
    </ul>
  );
}
