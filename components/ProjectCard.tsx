'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  href: string;
  index?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  tags,
  href,
  index = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <Link href={href} className="block">
        <div className="relative overflow-hidden rounded-2xl bg-lavender-100 dark:bg-lavender-900/20 aspect-video mb-6">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-lavender-600/20 to-baby-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="relative z-10">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-block px-3 py-1 text-xs font-medium text-lavender-600 dark:text-lavender-400 bg-lavender-100 dark:bg-lavender-900/30 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-xl md:text-2xl font-bold text-dark-gray dark:text-cream mb-2 group-hover:text-lavender-600 dark:group-hover:text-lavender-400 transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm md:text-base text-dark-gray/70 dark:text-cream/70 mb-6 line-clamp-2 group-hover:text-dark-gray dark:group-hover:text-cream transition-colors">
            {description}
          </p>

          {/* CTA */}
          <div className="flex items-center gap-2 text-lavender-600 dark:text-lavender-400 font-medium text-sm group-hover:gap-3 transition-all">
            <span>View Case Study</span>
            <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
