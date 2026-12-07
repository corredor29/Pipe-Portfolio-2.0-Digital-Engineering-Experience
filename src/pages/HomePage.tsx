import { useTranslation } from 'react-i18next';
import { HomeIntroduction } from '@/features/home';
import { ResumeLink } from '@/features/resume';
import { site } from '@/app/config/site.config';
import { Page } from './Page';
export default function HomePage() {
  const { t } = useTranslation('home');
  return (
    <Page title={t('title')}>
      <HomeIntroduction />
      <p>
        <ResumeLink />
      </p>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: site.name,
          url: site.url,
          sameAs: [site.github],
        }).replace(/</g, '\u003c')}
      </script>
    </Page>
  );
}
