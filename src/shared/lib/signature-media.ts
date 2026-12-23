import avif480 from '@/assets/signature/portrait-480.avif';
import avif800 from '@/assets/signature/portrait-800.avif';
import avif1200 from '@/assets/signature/portrait-1200.avif';
import portrait480 from '@/assets/signature/portrait-480.webp';
import portrait800 from '@/assets/signature/portrait-800.webp';
import portrait1200 from '@/assets/signature/portrait-1200.webp';
import desktop640 from '@/assets/signature/kodetto-desktop-640.webp';
import desktop1100 from '@/assets/signature/kodetto-desktop-1100.webp';
import mobile360 from '@/assets/signature/kodetto-mobile-360.webp';
import mobile520 from '@/assets/signature/kodetto-mobile-520.webp';
import auto480 from '@/assets/signature/autotaller-480.webp';
import auto800 from '@/assets/signature/autotaller-800.webp';
import auto1100 from '@/assets/signature/autotaller-1100.webp';
export const media = {
  portraitAvif: {
    src: avif800,
    set: `${avif480} 480w, ${avif800} 800w, ${avif1200} 1200w`,
  },
  portrait: {
    src: portrait800,
    set: `${portrait480} 480w, ${portrait800} 800w, ${portrait1200} 1200w`,
  },
  desktop: {
    src: desktop1100,
    set: `${desktop640} 640w, ${desktop1100} 1100w`,
  },
  mobile: { src: mobile520, set: `${mobile360} 360w, ${mobile520} 520w` },
  auto: {
    src: auto800,
    set: `${auto480} 480w, ${auto800} 800w, ${auto1100} 1100w`,
  },
};
