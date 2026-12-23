import { media } from './signature-media';
// Discover the LCP portrait before the lazy home route, only on its landing URL.
if (window.location.pathname === '/') {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.type = 'image/avif';
  link.crossOrigin = 'anonymous';
  link.href = media.portraitAvif.src;
  link.imageSrcset = media.portraitAvif.set;
  link.imageSizes =
    '(max-width:672px) 65vw, (max-width:1088px) 48vw, (min-width:1920px) 560px, 38vw';
  link.fetchPriority = 'high';
  document.head.append(link);
}
