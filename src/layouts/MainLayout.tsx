import { useEffect, useRef } from 'react';
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigation,
} from 'react-router';
import { Navbar } from '@/shared/components/navigation/Navbar';
import { SkipLink } from '@/shared/components/navigation/SkipLink';
import { Footer } from '@/shared/components/layout/Footer';
import { Spinner } from '@/shared/components/feedback/Spinner';
export function MainLayout() {
  const { pathname, hash } = useLocation();
  const navigation = useNavigation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (navigation.state === 'idle') {
      if (previousPath.current === pathname && !hash) return;
      previousPath.current = pathname;
      const target = hash
        ? document.getElementById(decodeURIComponent(hash.slice(1)))
        : document.querySelector<HTMLElement>('main h1');
      target?.focus({ preventScroll: true });
      if (hash) target?.scrollIntoView();
    }
  }, [pathname, hash, navigation.state]);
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
      <ScrollRestoration />
    </>
  );
}
