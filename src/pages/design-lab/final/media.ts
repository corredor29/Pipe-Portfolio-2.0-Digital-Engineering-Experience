import portrait480 from './assets/portrait-480.webp';
import portrait800 from './assets/portrait-800.webp';
import portrait1200 from './assets/portrait-1200.webp';
import desktop640 from './assets/kodetto-desktop-640.webp';
import desktop1100 from './assets/kodetto-desktop-1100.webp';
import mobile360 from './assets/kodetto-mobile-360.webp';
import mobile520 from './assets/kodetto-mobile-520.webp';
import auto480 from './assets/autotaller-480.webp';
import auto800 from './assets/autotaller-800.webp';
import auto1100 from './assets/autotaller-1100.webp';
export const media = {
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
