import { useTranslation } from 'react-i18next';
import { AboutIntroduction } from '@/features/about';
import { SkillsList } from '@/features/skills';
import { TestimonialsList } from '@/features/testimonials';
import { experiences } from '@/features/experience';
import { education } from '@/features/education';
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
      <Section aria-labelledby="experience">
        <SectionHeading id="experience">{t('experience')}</SectionHeading>
        {experiences.length === 0 && <p>{t('pending')}</p>}
      </Section>
      <Section aria-labelledby="education">
        <SectionHeading id="education">{t('education')}</SectionHeading>
        {education.length === 0 && <p>{t('pending')}</p>}
      </Section>
      <Section aria-labelledby="testimonials">
        <SectionHeading id="testimonials">{t('testimonials')}</SectionHeading>
        <TestimonialsList />
      </Section>
    </Page>
  );
}
