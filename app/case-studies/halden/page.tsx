import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import HaldenMockup from '@/components/mockups/HaldenMockup';

export const metadata: Metadata = {
  title: 'Halden — Cashflow clarity for independent studios | Aleena Kamran',
  description:
    'Case study: a finance workspace designed around one decision, helping independent studio owners see what is safe to spend.',
};

export default function HaldenCaseStudyPage() {
  return <CaseStudyPage slug="halden" solutionVisual={<HaldenMockup />} />;
}
