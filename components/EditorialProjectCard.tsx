import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import EditorialReveal from '@/components/EditorialReveal';

type Project = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  tags: string[];
  href: string;
};

export default function EditorialProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <EditorialReveal className="editorial-project" delay={index * 0.08}>
      <Link className="editorial-project-link" href={project.href}>
        <div className="editorial-project-image">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            className="editorial-project-photo"
          />
        </div>
        <div className="editorial-project-copy">
          <div className="editorial-project-topline">
            <span>Case study {project.number}</span>
            <span className="editorial-project-arrow" aria-hidden="true">↗</span>
          </div>
          <h3 className="editorial-display editorial-project-title">{project.title}</h3>
          <p className="editorial-project-subtitle">{project.subtitle}</p>
          <p className="editorial-project-description">{project.description}</p>
          <ul className="editorial-project-tags" aria-label={`${project.title} disciplines`}>
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
      </Link>
    </EditorialReveal>
  );
}
