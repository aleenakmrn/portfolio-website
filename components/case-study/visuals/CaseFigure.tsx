import type { ReactNode } from 'react';

export default function CaseFigure({
  number,
  caption,
  tone = 'paper',
  children,
}: {
  number: string;
  caption: string;
  tone?: 'paper' | 'board' | 'flat';
  children: ReactNode;
}) {
  return (
    <figure className="case-figure cv-figure">
      <div className={`case-figure-stage cv-stage cv-stage-${tone}`}>{children}</div>
      <figcaption className="case-figure-caption">
        <span>Fig. {number}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
