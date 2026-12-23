import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { Container } from '@/shared/components/layout/Container';
import { SEO } from '@/shared/components/seo/SEO';
import { PageTransition } from '@/shared/animations/components/PageTransition';
import { site } from '@/app/config/site.config';
import '@/styles/pages.css';
export function Page({
  title,
  description,
  children,
  noindex = false,
  bare = false,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  noindex?: boolean;
  /** Solo SEO y transición: el contenido pone su propio título. */
  bare?: boolean;
}) {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  return (
    <PageTransition>
      <SEO
        title={title}
        description={description || t('description')}
        canonical={`${site.url}${pathname}`}
        language={i18n.resolvedLanguage || 'es'}
        noindex={noindex}
      />
      {bare ? (
        children
      ) : (
        <Container className="page">
          <h1 tabIndex={-1}>{title}</h1>
          {children}
        </Container>
      )}
    </PageTransition>
  );
}
