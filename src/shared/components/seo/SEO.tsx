export interface SEOProps {
  title: string;
  description: string;
  canonical: string;
  language: string;
  noindex?: boolean;
}
export function SEO({
  title,
  description,
  canonical,
  language,
  noindex = false,
}: SEOProps) {
  return (
    <>
      <title>{`${title} | Felipe Corredor`}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noindex ? 'noindex, follow' : 'index, follow'}
      />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta
        property="og:locale"
        content={language === 'en' ? 'en_US' : 'es_CO'}
      />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </>
  );
}
