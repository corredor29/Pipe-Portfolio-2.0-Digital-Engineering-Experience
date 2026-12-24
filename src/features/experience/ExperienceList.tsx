import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { experiences } from '.';
export function ExperienceList() {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'es';
  return (
    <ul className="record">
      {experiences.map((item) => (
        <li key={item.id}>
          <h3>
            <Link to={`/proyectos/${item.slug}`}>{item.name}</Link>
          </h3>
          <div>
            <p className="record-role">{item.role[language]}</p>
            <p>{item.description[language]}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
