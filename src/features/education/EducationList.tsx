import { useTranslation } from 'react-i18next';
import { education } from '.';
export function EducationList() {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'es';
  return (
    <ul className="record">
      {education.map((item) => (
        <li key={item.id}>
          <h3>{item.institution}</h3>
          <div>
            <p className="record-role">{item.qualification[language]}</p>
            <p>{item.period}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
