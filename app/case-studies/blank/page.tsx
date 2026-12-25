import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import BlankTaskMockup from '@/components/mockups/BlankTaskMockup';

export const metadata: Metadata = {
  title: 'BLANK — Executive dysfunction support | Aleena Kamran',
  description:
    'Case study: a Chrome extension that turns overwhelming assignments into calm, achievable steps for students with executive dysfunction.',
};

export default function BlankCaseStudyPage() {
  return <CaseStudyPage slug="blank" solutionVisual={<BlankTaskMockup />} />;
}
