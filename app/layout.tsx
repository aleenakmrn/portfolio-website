import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import '../styles/globals.css';
import Y2KBackground from '@/components/Y2KBackground';

export const metadata: Metadata = {
  title: 'Aleena Kamran | UX/UI Designer',
  description: 'Thoughtful digital experiences that reduce friction and create clarity. Explore my work in accessible design, user research, and product thinking.',
  keywords: 'UX Designer, UI Designer, Product Design, Accessibility, Design Systems',
  authors: [{ name: 'Aleena Kamran' }],
  creator: 'Aleena Kamran',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aleenakamran.com',
    title: 'Aleena Kamran | UX/UI Designer',
    description: 'Thoughtful digital experiences that reduce friction and create clarity.',
    siteName: 'Aleena Kamran Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aleena Kamran | UX/UI Designer',
    description: 'Thoughtful digital experiences that reduce friction and create clarity.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="overflow-x-hidden">
        <Y2KBackground />
        <Suspense fallback={<div />}>
          {children}
        </Suspense>
      </body>
    </html>
  );
}
