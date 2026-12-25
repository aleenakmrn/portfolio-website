import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import OtterLessonMockup from '@/components/mockups/OtterLessonMockup';

export const metadata: Metadata = {
  title: 'Otter Wise — Romance scam prevention | Aleena Kamran',
  description:
    'Case study: an empathy-led learning platform that helps adults 40+ recognise and avoid romance scams through practice and peer support.',
};

export default function OtterWiseCaseStudyPage() {
  return <CaseStudyPage slug="otter-wise" solutionVisual={<OtterLessonMockup />} />;
}
