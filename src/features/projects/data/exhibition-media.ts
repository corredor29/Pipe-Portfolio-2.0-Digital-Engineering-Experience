import type { ExhibitionMedia } from '../types/exhibition.types';
import kodettoDesktop0 from '@/assets/signature/kodetto-desktop-640.webp';
import kodettoDesktop1 from '@/assets/signature/kodetto-desktop-1100.webp';
import kodettoMobile0 from '@/assets/signature/kodetto-mobile-360.webp';
import kodettoMobile1 from '@/assets/signature/kodetto-mobile-520.webp';
import auto0 from '@/assets/signature/autotaller-480.webp';
import auto1 from '@/assets/signature/autotaller-800.webp';
import auto2 from '@/assets/signature/autotaller-1100.webp';
import nexus0 from '@/assets/projects/exhibition/nexus-480.webp';
import nexus1 from '@/assets/projects/exhibition/nexus-900.webp';
import nexus2 from '@/assets/projects/exhibition/nexus-1500.webp';
import smart0 from '@/assets/projects/exhibition/smart-480.webp';
import smart1 from '@/assets/projects/exhibition/smart-900.webp';
import smart2 from '@/assets/projects/exhibition/smart-1400.webp';
import laptop0 from '@/assets/projects/exhibition/laptop-480.webp';
import laptop1 from '@/assets/projects/exhibition/laptop-900.webp';
import ketto0 from '@/assets/projects/exhibition/ketto-160.webp';
import ketto1 from '@/assets/projects/exhibition/ketto-320.webp';
export const exhibitionMedia = {
  kodettoDesktop: {
    src: kodettoDesktop1,
    srcSet: `${kodettoDesktop0} 640w, ${kodettoDesktop1} 1100w`,
    width: 1100,
    height: 700,
  },
  kodettoMobile: {
    src: kodettoMobile1,
    srcSet: `${kodettoMobile0} 360w, ${kodettoMobile1} 520w`,
    width: 520,
    height: 1100,
  },
  auto: {
    src: auto2,
    srcSet: `${auto0} 480w, ${auto1} 800w, ${auto2} 1100w`,
    width: 1100,
    height: 528,
  },
  nexus: {
    src: nexus2,
    srcSet: `${nexus0} 480w, ${nexus1} 900w, ${nexus2} 1500w`,
    width: 1500,
    height: 748,
  },
  smart: {
    src: smart2,
    srcSet: `${smart0} 480w, ${smart1} 900w, ${smart2} 1400w`,
    width: 1400,
    height: 705,
  },
  laptop: {
    src: laptop1,
    srcSet: `${laptop0} 480w, ${laptop1} 900w`,
    width: 900,
    height: 553,
  },
  ketto: {
    src: ketto1,
    srcSet: `${ketto0} 160w, ${ketto1} 320w`,
    width: 320,
    height: 320,
  },
} satisfies Record<string, ExhibitionMedia>;
