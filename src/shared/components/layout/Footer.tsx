import { useTranslation } from 'react-i18next';
import { Container } from './Container';
export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="site-footer">
      <Container>
        <p>© {new Date().getFullYear()} Felipe Corredor Silva</p>
        <a
          href="https://github.com/corredor29"
          rel="noreferrer"
          target="_blank"
        >
          GitHub
        </a>
        <a href="#main-content">{t('backTop')}</a>
      </Container>
    </footer>
  );
}
