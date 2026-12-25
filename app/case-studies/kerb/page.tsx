import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import KerbMockup from '@/components/mockups/KerbMockup';

export const metadata: Metadata = {
  title: 'Kerb — Step-free routes for every commute | Aleena Kamran',
  description:
    'Case study: a transit companion built from field research with disabled riders, making step-free journeys the default.',
};

export default function KerbCaseStudyPage() {
  return <CaseStudyPage slug="kerb" solutionVisual={<KerbMockup />} />;
}
