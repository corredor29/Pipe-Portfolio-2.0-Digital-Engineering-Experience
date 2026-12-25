import { Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { HomeStage } from '@/features/home';
import { Minis, Worlds } from '@/features/projects';
import { Ride } from '@/features/ride';
import { useAfterFirstPaint } from '@/shared/hooks/useAfterFirstPaint';
import { useEngaged } from '@/shared/hooks/useEngaged';
import { SEO } from '@/shared/components/seo/SEO';
import { env } from '@/app/config/env.config';
import { site } from '@/app/config/site.config';
// El erizo guía llega aparte: no pesa en la primera carga.
const Guide = lazy(() =>
  import('@/features/guide').then((m) => ({ default: m.Guide })),
);
// El formulario está al final: llega cuando el visitante ya hace algo.
const ContactSection = lazy(() =>
  import('@/features/contact').then((m) => ({ default: m.ContactSection })),
);
// Guarda el sitio y el ancla mientras tanto.
const contactSlot = (
  <section
    id="contacto"
    tabIndex={-1}
    style={{ minHeight: 'var(--contact-slot, 58rem)', background: '#0e1318' }}
  />
);
export default function HomePage() {
  const { t, i18n } = useTranslation('signature');
  // La portada se pinta sin esperar a los veinte proyectos.
  const painted = useAfterFirstPaint();
  const engaged = useEngaged();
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
          {engaged ? (
            <Suspense fallback={contactSlot}>
              <ContactSection heading="h2" accessKey={env.web3formsAccessKey} />
            </Suspense>
          ) : (
            contactSlot
          )}
          {engaged && (
            <Suspense fallback={null}>
              <Guide />
            </Suspense>
          )}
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
