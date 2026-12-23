import { Ball } from '@/shared/components/tech/Ball';
import { TECH } from '@/shared/components/tech/tech.data';
export function SkillsList() {
  return (
    <ul className="skills-list">
      {TECH.map(({ name }) => (
        <li key={name}>
          <span aria-hidden="true">
            <Ball name={name} />
          </span>
          {name}
        </li>
      ))}
    </ul>
  );
}
