import Link from 'next/link';
import EditorialReveal from '@/components/EditorialReveal';
import ProjectMedia from '@/components/editorial/ProjectMedia';
import type { Project } from '@/lib/projects';

export default function EditorialProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <EditorialReveal className="editorial-project" delay={index * 0.08}>
      <Link className="editorial-project-link" href={`/case-studies/${project.slug}`}>
        <div className="editorial-project-image">
          <ProjectMedia
            image={project.cover}
            alt={project.coverAlt}
            objectPosition={project.coverPosition}
          />
        </div>
        <div className="editorial-project-copy">
          <div className="editorial-project-topline">
            <span>Case study {project.number}</span>
            <span className="editorial-project-arrow" aria-hidden="true">↗</span>
          </div>
          <h3 className="editorial-display editorial-project-title">{project.title}</h3>
          <p className="editorial-project-subtitle">{project.subtitle}</p>
          <p className="editorial-project-description">{project.summary}</p>
          <ul className="editorial-project-tags" aria-label={`${project.title} disciplines`}>
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
      </Link>
    </EditorialReveal>
  );
}
