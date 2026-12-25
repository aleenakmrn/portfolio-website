import type { StaticImageData } from 'next/image';
import blankCover from '@/images/Desktop Computer Mockup.png';
import otterWiseCover from '@/images/Romance Scam Awareness App.png';
import haldenCover from '@/images/halden-cover.png';
import kerbCover from '@/images/kerb-cover.png';

export type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  year: string;
  tags: string[];
  cover: StaticImageData;
  coverAlt: string;
  coverPosition?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'blank',
    number: '01',
    title: 'BLANK',
    subtitle: 'Executive dysfunction support',
    summary: 'A Chrome extension that turns overwhelming assignments into calm, achievable steps.',
    year: '2025–2026',
    tags: ['Accessibility', 'Product design', 'Research'],
    cover: blankCover,
    coverAlt: 'BLANK assignment breakdown interface on a desktop monitor',
    coverPosition: '60% center',
    featured: true,
  },
  {
    slug: 'otter-wise',
    number: '02',
    title: 'Otter Wise',
    subtitle: 'Romance scam prevention',
    summary: 'An empathy-led learning platform that helps adults 40+ spot scams and act with confidence.',
    year: '2026',
    tags: ['Social impact', 'Education', 'Safety'],
    cover: otterWiseCover,
    coverAlt: 'Otter Wise mobile app screens showing account creation and branding',
  },
  {
    slug: 'halden',
    number: '03',
    title: 'Halden',
    subtitle: 'Cashflow clarity for independent studios',
    summary: 'A finance workspace built around one question: how much is actually safe to spend?',
    year: '2026',
    tags: ['Product design', 'Fintech', 'Data'],
    cover: haldenCover,
    coverAlt: 'Halden cashflow dashboard on a laptop showing the safe-to-spend figure',
    coverPosition: 'center',
  },
  {
    slug: 'kerb',
    number: '04',
    title: 'Kerb',
    subtitle: 'Step-free routes for every commute',
    summary: 'A transit companion that plans around accessibility instead of assuming every staircase is fine.',
    year: '2026',
    tags: ['Accessibility', 'Mobility', 'Field research'],
    cover: kerbCover,
    coverAlt: 'Kerb mobile app showing a step-free route and accessible station entrance details',
    coverPosition: 'center',
  },
];

export function getProject(slug: string): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    throw new Error(`Unknown project: ${slug}`);
  }
  return project;
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((item) => item.slug === slug);
  return projects[(index + 1) % projects.length];
}
