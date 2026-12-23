import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { HomeSignature, HomeIntroduction } from '@/features/home';
import { SelectedWork } from '@/features/projects/exhibition';
import { ResumeLink } from '@/features/resume';
import { SEO } from '@/shared/components/seo/SEO';
import { site } from '@/app/config/site.config';
export default function HomePage() {
  const { t, i18n } = useTranslation('signature');
  return (
    <>
      <SEO
        title={t('metaTitle')}
        description={t('intro')}
        canonical={site.url + '/'}
        language={i18n.resolvedLanguage || 'es'}
      />
      <HomeSignature>
        <SelectedWork />
      </HomeSignature>
      <section
        className="home-existing"
        data-nav-surface="ink"
        aria-labelledby="professional-continuity"
      >
        <h2 id="professional-continuity">{t('profileHeading')}</h2>
        <HomeIntroduction />
        <Link className="text-link" to="/sobre-mi">
          {t('profileLink')}
        </Link>
        <ResumeLink />
      </section>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: site.name,
          url: site.url,
          sameAs: [site.github],
        }).replace(/</g, '\\u003c')}
      </script>
    </>
  );
}
