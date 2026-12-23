import { resumePath } from '@/shared/config/resume';
import { env } from './env.config';
export const site = {
  name: 'Felipe Corredor',
  url: env.siteUrl,
  description:
    'Portafolio profesional de Felipe Corredor, desarrollador fullstack.',
  github: 'https://github.com/corredor29',
  resume: resumePath,
};
