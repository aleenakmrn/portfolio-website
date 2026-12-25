import type { Metadata } from 'next';
import Link from 'next/link';
import EditorialFooter from '@/components/EditorialFooter';
import EditorialNavbar from '@/components/EditorialNavbar';
import EditorialProjectCard from '@/components/EditorialProjectCard';
import EditorialReveal from '@/components/EditorialReveal';
import { projects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Work — Case studies | Aleena Kamran',
  description:
    'Four UX/UI case studies spanning accessibility, social impact, fintech and mobility, with research, process and outcomes.',
};

export default function WorkPage() {
  return (
    <main className="editorial-page">
      <EditorialNavbar />

      <section className="editorial-container work-hero" aria-labelledby="work-title">
        <EditorialReveal>
          <p className="editorial-kicker">Work index · {projects.length} case studies</p>
          <h1 className="editorial-display editorial-hero-title" id="work-title">
            Selected<br /><span>work.</span>
          </h1>
          <p className="editorial-intro">
            Four projects spanning accessibility, social impact, fintech and mobility. Each one
            documents the research, the decisions and what I learned along the way.
          </p>
        </EditorialReveal>
      </section>

      <section className="editorial-container editorial-work" aria-label="All case studies">
        <div className="editorial-project-list">
          {projects.map((project, index) => (
            <EditorialProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="editorial-container work-cta" aria-labelledby="work-cta-title">
        <EditorialReveal>
          <p className="editorial-kicker">Like what you see?</p>
          <h2 className="editorial-display editorial-section-title" id="work-cta-title">
            Let&apos;s make something <span>useful.</span>
          </h2>
          <div className="work-cta-links">
            <Link className="editorial-button editorial-button-dark" href="/#contact">
              Get in touch <span aria-hidden="true">↗</span>
            </Link>
            <Link className="editorial-button editorial-button-outline" href="/about">
              More about me <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </EditorialReveal>
      </section>

      <EditorialFooter />
    </main>
  );
}
