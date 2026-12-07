import { NavLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Container } from '../layout/Container';
export function Navbar() {
  const { t, i18n } = useTranslation('navigation');
  return (
    <header className="site-header">
      <Container>
        <nav aria-label={t('label')} className="navigation">
          <NavLink to="/" className="brand">
            Felipe Corredor
          </NavLink>
          <ul>
            {[
              ['/', 'inicio'],
              ['/proyectos', 'proyectos'],
              ['/sobre-mi', 'sobreMi'],
              ['/contacto', 'contacto'],
            ].map(([to = '/', key = 'inicio']) => (
              <li key={to}>
                <NavLink to={to} end>
                  {t(key)}
                </NavLink>
              </li>
            ))}
          </ul>
          <label className="language">
            {t('language')}
            <select
              value={i18n.resolvedLanguage}
              onChange={(event) => void i18n.changeLanguage(event.target.value)}
            >
              <option value="es" lang="es">
                Español
              </option>
              <option value="en" lang="en">
                English
              </option>
            </select>
          </label>
        </nav>
      </Container>
    </header>
  );
}
