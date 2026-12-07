import data from './data/skills.json';
export interface Skill {
  id: string;
  name: string;
  category: string;
  source: string;
}
export const skills: readonly Skill[] = data;
export function SkillsList() {
  return (
    <ul className="skills-list">
      {skills.map((skill) => (
        <li key={skill.id}>{skill.name}</li>
      ))}
    </ul>
  );
}
