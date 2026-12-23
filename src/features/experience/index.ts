import type { Localized } from '@/shared/types/content';
export interface Experience {
  id: string;
  organization: string;
  role: Localized;
  startDate: string;
  endDate: string | null;
  description: Localized;
  evidenceUrl: string;
}
// The old portfolio has no verifiable employment timeline. Populate from confirmed records.
export const experiences: readonly Experience[] = [];
