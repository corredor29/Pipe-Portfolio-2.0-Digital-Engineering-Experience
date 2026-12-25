import { Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { HomeStage } from '@/features/home';
import { Minis, Worlds } from '@/features/projects';
import { ContactSection } from '@/features/contact';
import { Ride } from '@/features/ride';
import { useAfterFirstPaint } from '@/shared/hooks/useAfterFirstPaint';
import { SEO } from '@/shared/components/seo/SEO';
import { env } from '@/app/config/env.config';
import { site } from '@/app/config/site.config';
// El erizo guía llega aparte: no pesa en la primera carga.
const Guide = lazy(() =>
  import('@/features/guide').then((m) => ({ default: m.Guide })),
);
export default function HomePage() {
  const { t, i18n } = useTranslation('signature');
  // La portada se pinta sin esperar a los veinte proyectos.
  const painted = useAfterFirstPaint();
  return (
    <>
      <SEO
        title={t('metaTitle')}
        description={t('intro')}
        canonical={site.url + '/'}
        language={i18n.resolvedLanguage || 'es'}
      />
      <HomeStage />
      {painted && (
        <>
          <Worlds />
          <Minis />
          {/* La tubería termina en el formulario. */}
          <Ride id="contact" />
          <ContactSection heading="h2" accessKey={env.web3formsAccessKey} />
          <Suspense fallback={null}>
            <Guide />
          </Suspense>
        </>
      )}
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
