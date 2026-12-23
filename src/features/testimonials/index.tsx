import { useTranslation } from 'react-i18next';
import type { Localized } from '@/shared/types/content';
import { languageOf } from '@/shared/types/content';
import data from './data/testimonials.json';
export interface Testimonial {
  id: string;
  name: string;
  role: Localized;
  company: string | null;
  quote: Localized;
  relation: Localized;
  image: string;
  source: string;
}
export const testimonials: readonly Testimonial[] = data;
export function TestimonialsList() {
  const { i18n } = useTranslation();
  const language = languageOf(i18n.resolvedLanguage || 'es');
  return (
    <div className="testimonials">
      {testimonials.map((person) => (
        <figure key={person.id} className="testimonial">
          <blockquote>
            <p>{person.quote[language]}</p>
          </blockquote>
          <figcaption>
            <b>{person.name}</b>
            <br />
            {person.role[language]}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
