import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
const Exhibition = lazy(() => import('./Exhibition'));
export function SelectedWork() {
  const { t } = useTranslation('exhibition');
  const anchor = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (visible || !anchor.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px' },
    );
    observer.observe(anchor.current);
    return () => observer.disconnect();
  }, [visible]);
  const fallback = (
    <div
      className="work-loading"
      style={{
        minHeight: '32rem',
        padding: '3rem var(--signature-gutter)',
        color: 'var(--color-accent)',
      }}
    >
      <h2 style={{ fontSize: 'clamp(2rem,6vw,5rem)', lineHeight: 1 }}>
        SELECTED WORK
      </h2>
      <p>{t('intro')}</p>
      <button
        className="text-link"
        type="button"
        onClick={() => setVisible(true)}
      >
        {t('begin')}
      </button>
    </div>
  );
  return (
    <div ref={anchor} className="work-loader">
      {visible ? (
        <Suspense fallback={fallback}>
          <Exhibition />
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}
