import { useTranslation } from 'react-i18next';
import { AboutIntroduction } from '@/features/about';
import { EducationList } from '@/features/education';
import { ExperienceList } from '@/features/experience';
import { Timeline } from '@/features/timeline';
import { SkillsList } from '@/features/skills';
import { TestimonialsList } from '@/features/testimonials';
import { ResumeLink } from '@/features/resume';
import { Section } from '@/shared/components/layout/Section';
import { SectionHeading } from '@/shared/components/layout/SectionHeading';
import { Page } from './Page';
export default function AboutPage() {
  const { t, i18n } = useTranslation();
  return (
    <Page title={t('about:title')}>
      <AboutIntroduction />
      <p>
        <ResumeLink />
      </p>
      <Section aria-labelledby="experience">
        <SectionHeading id="experience">{t('experience')}</SectionHeading>
        <ExperienceList />
      </Section>
      <Section aria-labelledby="education">
        <SectionHeading id="education">{t('education')}</SectionHeading>
        <EducationList />
      </Section>
      <Section aria-labelledby="path">
        <SectionHeading id="path">
          {i18n.resolvedLanguage === 'en' ? 'Path' : 'Camino'}
        </SectionHeading>
        <Timeline />
      </Section>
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
