'use client';

import Image from 'next/image';
import Link from 'next/link';
import EditorialNavbar from '@/components/EditorialNavbar';
import EditorialProjectCard from '@/components/EditorialProjectCard';
import EditorialReveal from '@/components/EditorialReveal';
import EditorialFooter from '@/components/EditorialFooter';
import blankImage from '../images/Desktop Computer Mockup.png';
import otterWiseImage from '../images/Romance Scam Awareness App.png';

const projects = [
  {
    number: '01',
    title: 'BLANK',
    subtitle: 'Executive dysfunction support',
    description: 'Chrome extension reducing cognitive load for neurodivergent students.',
    image: blankImage,
    imageAlt: 'BLANK project interface displayed on a desktop mockup',
    tags: ['Accessibility', 'Product design', 'Research'],
    href: '/case-studies/blank',
  },
  {
    number: '02',
    title: 'Otter Wise',
    subtitle: 'Romance scam prevention',
    description: 'Educational platform empowering adults to recognize and avoid romance scams.',
    image: otterWiseImage,
    imageAlt: 'Otter Wise romance scam awareness app interface',
    tags: ['Education', 'Safety', 'Community'],
    href: '/case-studies/otter-wise',
  },
];

const interests = [
  'Designing for accessibility',
  'Research-driven approach',
  'Chronically online',
  'Y2K enthusiast',
  'Systems thinker',
  'Motion design obsessed',
  'Loves experimental UI',
  'Built 2 case studies',
];

export default function EditorialHomepage() {
  return (
    <main className="editorial-page">
      <EditorialNavbar />

      <section className="editorial-hero editorial-container" aria-labelledby="hero-title">
        <EditorialReveal className="editorial-hero-copy">
          <p className="editorial-kicker">Independent designer · Toronto</p>
          <h1 className="editorial-display editorial-hero-title" id="hero-title">
            Design<br />with <span>care.</span>
          </h1>
          <p className="editorial-intro">
            I&apos;m Aleena, a UX/UI designer passionate about accessibility, systems thinking,
            and creating products that truly serve their users. I blend research, strategy,
            and experimental design to build interfaces that feel both beautiful and intentional.
          </p>
          <Link className="editorial-button editorial-button-dark" href="#work">
            Selected work <span aria-hidden="true">↘</span>
          </Link>
        </EditorialReveal>

        <EditorialReveal className="editorial-hero-image" delay={0.12}>
          <Image
            src={blankImage}
            alt="BLANK project mockup from Aleena’s portfolio"
            priority
            sizes="(max-width: 760px) 100vw, 48vw"
          />
        </EditorialReveal>
      </section>

      <section className="editorial-work editorial-container" id="work" aria-labelledby="work-title">
        <EditorialReveal className="editorial-section-heading">
          <div>
            <p className="editorial-kicker">Selected work</p>
            <h2 className="editorial-display editorial-section-title" id="work-title">
              Projects that tell a story
            </h2>
          </div>
          <Link className="editorial-text-link" href="/work">
            View all projects <span aria-hidden="true">↗</span>
          </Link>
        </EditorialReveal>

        <div className="editorial-project-list">
          {projects.map((project, index) => (
            <EditorialProjectCard key={project.number} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="editorial-about" id="about" aria-labelledby="about-title">
        <div className="editorial-container editorial-about-inner">
          <EditorialReveal>
            <p className="editorial-kicker">A little about me</p>
            <h2 className="editorial-display editorial-section-title" id="about-title">
              Design is research<br />with <span>intention.</span>
            </h2>
          </EditorialReveal>
          <EditorialReveal className="editorial-about-copy" delay={0.1}>
            <p>
              I believe that great design emerges from empathy and deep research. By
              understanding real user needs and constraints, I create solutions that feel
              intuitive, accessible, and beautifully intentional.
            </p>
            <p>
              I specialize in accessible design, neurodivergent-centered products, and
              systems thinking. When I’m not designing, I’m exploring experimental UI,
              thinking about Y2K nostalgia, and building thoughtful systems.
            </p>
            <Link className="editorial-text-link" href="/about">
              Read my full story <span aria-hidden="true">↗</span>
            </Link>
          </EditorialReveal>
        </div>
        <div className="editorial-container">
          <ul className="editorial-interests" aria-label="Design interests and focus">
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="editorial-contact editorial-container" id="contact" aria-labelledby="contact-title">
        <EditorialReveal className="editorial-contact-inner">
          <div>
            <p className="editorial-kicker">Have a good one in mind?</p>
            <h2 className="editorial-display editorial-section-title" id="contact-title">
              Let&apos;s create something meaningful.
            </h2>
            <p className="editorial-intro editorial-contact-copy">
              Interested in working together or just want to chat about design? I&apos;d love to connect.
            </p>
          </div>
          <div className="editorial-contact-links">
            <a className="editorial-button editorial-button-dark" href="mailto:hello@aleenakamran.com">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
            <a
              className="editorial-button editorial-button-outline"
              href="https://www.linkedin.com/in/aleena-kamran-2476b2261/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </EditorialReveal>
      </section>

      <EditorialFooter />
    </main>
  );
}
