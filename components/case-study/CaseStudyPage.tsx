import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import EditorialFooter from '@/components/EditorialFooter';
import EditorialNavbar from '@/components/EditorialNavbar';
import EditorialReveal from '@/components/EditorialReveal';
import SpotlightPanel from '@/components/editorial/SpotlightPanel';
import CaseStudyProgress from '@/components/case-study/CaseStudyProgress';
import { getCaseStudy } from '@/lib/caseStudies';
import { getNextProject, getProject, projects } from '@/lib/projects';

export default function CaseStudyPage({
  slug,
  solutionVisual,
}: {
  slug: string;
  solutionVisual: ReactNode;
}) {
  const study = getCaseStudy(slug);
  const project = getProject(slug);
  const nextProject = getNextProject(slug);
  const totalProjects = String(projects.length).padStart(2, '0');

  return (
    <main className="editorial-page case-page">
      <CaseStudyProgress />
      <EditorialNavbar />

      <header className="editorial-container case-hero">
        <EditorialReveal className="case-crumbs">
          <Link className="editorial-text-link" href="/work">
            <span aria-hidden="true">←</span> All work
          </Link>
          <span className="case-count">Case study {project.number} / {totalProjects}</span>
        </EditorialReveal>

        <EditorialReveal delay={0.05}>
          <div className="case-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
            <span>{project.year}</span>
          </div>
          <h1 className="editorial-display case-title">{project.title}</h1>
          <p className="case-subtitle">{project.subtitle}</p>
          <p className="case-intro">{study.intro}</p>
        </EditorialReveal>

        <EditorialReveal delay={0.1}>
          <div className="case-cover">
            <Image
              src={project.cover}
              alt={project.coverAlt}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 1280px"
              className="case-cover-photo"
              style={{ objectPosition: project.coverPosition }}
            />
          </div>
          <div className="case-cover-caption">
            <span>Fig. 01 — {project.title} overview</span>
            <span>{project.year}</span>
          </div>
        </EditorialReveal>
      </header>

      <section className="editorial-container case-meta-section" aria-label="Project details">
        <EditorialReveal>
          <dl className="case-meta">
            {study.meta.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </EditorialReveal>
      </section>

      <section className="editorial-container case-section" aria-labelledby="case-glance">
        <EditorialReveal>
          <div className="case-section-head">
            <p className="editorial-kicker">At a glance</p>
            <h2 className="editorial-display case-heading" id="case-glance">
              The short version
            </h2>
          </div>

          <div className="case-glance">
            {study.glance.map((item) => (
              <div key={item.label} className="case-glance-item">
                <span className="case-label">{item.label}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="case-results">
            {study.results.map((result) => (
              <div key={result.label} className="case-result">
                <strong>{result.value}</strong>
                <span>{result.label}</span>
              </div>
            ))}
          </div>
          <p className="case-note">{study.resultsNote}</p>
        </EditorialReveal>
      </section>

      <section className="editorial-container case-section" aria-labelledby="case-context">
        <EditorialReveal className="case-split">
          <div className="case-split-head">
            <p className="editorial-kicker">{study.context.kicker}</p>
            <h2 className="editorial-display case-heading" id="case-context">
              {study.context.title}
            </h2>
          </div>
          <div className="case-body">
            {study.context.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </EditorialReveal>
      </section>

      <section className="editorial-container case-section" aria-labelledby="case-research">
        <EditorialReveal>
          <div className="case-split-head">
            <p className="editorial-kicker">{study.research.kicker}</p>
            <h2 className="editorial-display case-heading" id="case-research">
              {study.research.title}
            </h2>
            <p className="case-lede">{study.research.intro}</p>
          </div>

          <div className="case-insights">
            {study.research.insights.map((insight) => (
              <article key={insight.title} className="case-insight">
                <span className="case-marker">{insight.marker}</span>
                <h3>{insight.title}</h3>
                <p>{insight.body}</p>
              </article>
            ))}
          </div>
        </EditorialReveal>
      </section>

      <section className="case-process-band" aria-labelledby="case-process">
        <div className="editorial-container case-section">
          <EditorialReveal>
            <div className="case-section-head">
              <p className="editorial-kicker">{study.process.kicker}</p>
              <h2 className="editorial-display case-heading" id="case-process">
                {study.process.title}
              </h2>
              <p className="case-lede">{study.process.intro}</p>
            </div>
          </EditorialReveal>

          <EditorialReveal>
            <ol className="case-steps">
              {study.process.steps.map((step, index) => (
                <li key={step.title} className="case-step">
                  <span className="case-step-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="case-step-main">
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                  <ul className="case-artifacts" aria-label={`${step.title} deliverables`}>
                    {step.artifacts.map((artifact) => (
                      <li key={artifact}>{artifact}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </EditorialReveal>
        </div>
      </section>

      <section className="editorial-container case-section" aria-labelledby="case-solution">
        <EditorialReveal className="case-split">
          <div className="case-split-head">
            <p className="editorial-kicker">{study.solution.kicker}</p>
            <h2 className="editorial-display case-heading" id="case-solution">
              {study.solution.title}
            </h2>
          </div>
          <p className="case-lede">{study.solution.intro}</p>
        </EditorialReveal>

        <EditorialReveal>
          <figure className="case-figure">
            <div className="case-figure-stage">{solutionVisual}</div>
            <figcaption className="case-figure-caption">
              <span>Fig. 02</span>
              <span>{study.solution.figureCaption}</span>
            </figcaption>
          </figure>
        </EditorialReveal>

        <div className="case-features">
          {study.solution.features.map((feature, index) => (
            <EditorialReveal key={feature.title} delay={index * 0.05}>
              <article className="case-feature">
                <span className="case-feature-mark" aria-hidden="true">+</span>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </section>

      <section className="case-outcome" aria-labelledby="case-outcome">
        <div className="editorial-container">
          <EditorialReveal>
            <SpotlightPanel className="case-outcome-panel">
              <div className="case-outcome-quote">
                <p className="editorial-kicker editorial-kicker-light">{study.outcome.kicker}</p>
                <blockquote id="case-outcome">{study.outcome.quote}</blockquote>
                <cite>— {study.outcome.attribution}</cite>
              </div>
              <div className="case-outcome-body">
                <p>{study.outcome.body}</p>
                {study.externalLinks?.map((link) => (
                  <a
                    key={link.href}
                    className="editorial-button editorial-button-paper"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </SpotlightPanel>
          </EditorialReveal>
        </div>
      </section>

      <section className="editorial-container case-section" aria-labelledby="case-learnings">
        <EditorialReveal className="case-section-head">
          <p className="editorial-kicker">{study.learnings.kicker}</p>
          <h2 className="editorial-display case-heading" id="case-learnings">
            {study.learnings.title}
          </h2>
        </EditorialReveal>

        <div className="case-lessons">
          {study.learnings.lessons.map((lesson) => (
            <EditorialReveal key={lesson.title}>
              <article className="case-lesson">
                <span className="case-lesson-arrow" aria-hidden="true">→</span>
                <h3>{lesson.title}</h3>
                <p>{lesson.body}</p>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </section>

      <section className="case-next" aria-labelledby="case-next-title">
        <div className="editorial-container">
          <Link className="case-next-link" href={`/case-studies/${nextProject.slug}`}>
            <div className="case-next-copy">
              <p className="editorial-kicker">Next case study · {nextProject.number}</p>
              <h2 className="editorial-display case-next-title" id="case-next-title">
                {nextProject.title}
              </h2>
              <p className="case-next-sub">{nextProject.subtitle}</p>
            </div>
            <div className="case-next-media">
              <Image
                src={nextProject.cover}
                alt=""
                fill
                sizes="(max-width: 760px) 34vw, 320px"
                className="case-next-photo"
                style={{ objectPosition: nextProject.coverPosition }}
              />
            </div>
            <span className="case-next-arrow" aria-hidden="true">↗</span>
          </Link>
          <div className="case-next-bottom">
            <Link className="editorial-text-link" href="/work">
              <span aria-hidden="true">←</span> Back to all work
            </Link>
            <Link className="editorial-text-link" href="/#contact">
              Start a conversation <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <EditorialFooter />
    </main>
  );
}
