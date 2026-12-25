import { Suspense, lazy, useEffect, useRef } from 'react';
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigation,
  useNavigationType,
} from 'react-router';
import { Navbar } from '@/shared/components/navigation/Navbar';
import { SkipLink } from '@/shared/components/navigation/SkipLink';
import { Footer } from '@/shared/components/layout/Footer';
import { Spinner } from '@/shared/components/feedback/Spinner';
import { useAfterFirstPaint } from '@/shared/hooks/useAfterFirstPaint';
// La terminal se descarga después de pintar la página.
const Terminal = lazy(() =>
  import('@/features/extras').then((m) => ({ default: m.Terminal })),
);
function hashTarget(hash: string) {
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}
export function MainLayout() {
  const { pathname, hash } = useLocation();
  const navigation = useNavigation();
  const type = useNavigationType();
  const previousPath = useRef(pathname);
  const landed = useRef(false);
  const painted = useAfterFirstPaint();
  useEffect(() => {
    if (navigation.state === 'idle') {
      // Al volver atrás manda la posición guardada, no el enlace antiguo.
      const returning = landed.current && type === 'POP';
      landed.current = true;
      if (previousPath.current === pathname && !hash) return;
      previousPath.current = pathname;
      const target = hash
        ? hashTarget(hash)
        : document.querySelector<HTMLElement>('main h1');
      target?.focus({ preventScroll: true });
      if (hash && !returning) target?.scrollIntoView();
    }
  }, [pathname, hash, navigation.state, type]);
  return (
    <>
      <SkipLink />
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        aria-busy={navigation.state !== 'idle'}
      >
        {navigation.state !== 'idle' && <Spinner />}
        <Outlet />
      </main>
      <Footer />
      {painted && (
        <Suspense fallback={null}>
          <Terminal />
        </Suspense>
      )}
      <ScrollRestoration />
    </>
  );
}
