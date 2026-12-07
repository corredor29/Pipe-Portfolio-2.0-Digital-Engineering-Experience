import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { MotionConfig } from 'motion/react';
import i18n from '@/i18n';
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <I18nextProvider i18n={i18n}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </I18nextProvider>
  );
}
