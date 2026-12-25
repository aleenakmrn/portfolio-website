import Link from 'next/link';
import EditorialNavbar from '@/components/EditorialNavbar';
import EditorialProjectCard from '@/components/EditorialProjectCard';
import EditorialReveal from '@/components/EditorialReveal';
import EditorialFooter from '@/components/EditorialFooter';
import InteractiveHeroMedia from '@/components/editorial/InteractiveHeroMedia';
import Magnetic from '@/components/editorial/Magnetic';
import SpotlightPanel from '@/components/editorial/SpotlightPanel';
import { projects } from '@/lib/projects';

const interests = [
  'Designing for accessibility',
  'Research-driven approach',
  'Chronically online',
  'Y2K enthusiast',
  'Systems thinker',
  'Motion design obsessed',
  'Loves experimental UI',
  'Built 4 case studies',
];

const featuredProject = projects[0];

export default function EditorialHomepage() {
  return (
    <main className="editorial-page">
      <EditorialNavbar contactHref="#contact" />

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
          <Magnetic>
            <Link className="editorial-button editorial-button-dark" href="#work">
              Selected work <span aria-hidden="true">↘</span>
            </Link>
          </Magnetic>
        </EditorialReveal>

        <EditorialReveal className="editorial-hero-image" delay={0.12}>
          <InteractiveHeroMedia
            image={featuredProject.cover}
            alt={featuredProject.coverAlt}
            href={`/case-studies/${featuredProject.slug}`}
            label={`Featured · Case study ${featuredProject.number}`}
            caption="BLANK — making the first step obvious"
            objectPosition={featuredProject.coverPosition}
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
            <EditorialProjectCard key={project.slug} project={project} index={index} />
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
        <EditorialReveal>
          <SpotlightPanel className="editorial-contact-panel">
            <p className="editorial-kicker editorial-kicker-light">Have a good one in mind?</p>
            <h2 className="editorial-display editorial-section-title" id="contact-title">
              Let&apos;s create something <span>meaningful.</span>
            </h2>
            <div className="editorial-contact-row">
              <p className="editorial-intro editorial-contact-copy">
                Interested in working together or just want to chat about design? I&apos;d love to connect.
              </p>
              <div className="editorial-contact-links">
                <Magnetic>
                  <a className="editorial-button editorial-button-paper" href="mailto:hello@aleenakamran.com">
                    Get in touch <span aria-hidden="true">↗</span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    className="editorial-button editorial-button-ghost"
                    href="https://www.linkedin.com/in/aleena-kamran-2476b2261/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </SpotlightPanel>
        </EditorialReveal>
      </section>

      <EditorialFooter />
    </main>
  );
}
