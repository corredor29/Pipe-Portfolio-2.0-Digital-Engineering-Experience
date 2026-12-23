import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import { MotionModeProvider } from '@/shared/motion/MotionMode';
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <I18nextProvider i18n={i18n}>
      <MotionModeProvider>{children}</MotionModeProvider>
    </I18nextProvider>
  );
}
