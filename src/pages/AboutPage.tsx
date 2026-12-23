import { useTranslation } from 'react-i18next';
import { AboutIntroduction } from '@/features/about';
import { SkillsList } from '@/features/skills';
import { TestimonialsList } from '@/features/testimonials';
import { ResumeLink } from '@/features/resume';
import { Section } from '@/shared/components/layout/Section';
import { SectionHeading } from '@/shared/components/layout/SectionHeading';
import { Page } from './Page';
export default function AboutPage() {
  const { t } = useTranslation();
  return (
    <Page title={t('about:title')}>
      <AboutIntroduction />
      <p>
        <ResumeLink />
      </p>
      <Section aria-labelledby="skills">
        <SectionHeading id="skills">{t('skills')}</SectionHeading>
        <SkillsList />
      </Section>
      <Section aria-labelledby="testimonials">
        <SectionHeading id="testimonials">{t('testimonials')}</SectionHeading>
        <TestimonialsList />
      </Section>
    </Page>
  );
}
