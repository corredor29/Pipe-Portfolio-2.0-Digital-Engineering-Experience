import { Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TextLink } from '@/shared/components/ui/TextLink';
export function ResumeLink() {
  const { t } = useTranslation();
  return (
    <TextLink href="/documents/HojaDeVida_FelipeCorreder.pdf" download>
      <Download size={18} aria-hidden="true" />
      {t('resume')}
    </TextLink>
  );
}
