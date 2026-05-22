'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface CaseStudySectionProps {
  title: string;
  description: string;
  image?: string;
  reverse?: boolean;
  index?: number;
  layout?: 'text-image' | 'full-width' | 'grid';
}

const CaseStudySection: React.FC<CaseStudySectionProps> = ({
  title,
  description,
  image,
  reverse = false,
  index = 0,
  layout = 'text-image',
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: index * 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  if (layout === 'full-width') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-full"
      >
        <motion.h2 variants={itemVariants} className="headline-2 mb-6 md:mb-8">
          {title}
        </motion.h2>
        <motion.p variants={itemVariants} className="subtitle mb-8 md:mb-12">
          {description}
        </motion.p>
        {image && (
          <motion.div
            variants={itemVariants}
            className="relative w-full aspect-video rounded-2xl overflow-hidden"
          >
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
            />
          </motion.div>
        )}
      </motion.div>
    );
  }

  if (layout === 'grid') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
      >
        <motion.div variants={itemVariants}>
          <h2 className="headline-2 mb-6">{title}</h2>
          <p className="subtitle">{description}</p>
        </motion.div>
        {image && (
          <motion.div variants={itemVariants} className="relative aspect-square rounded-2xl overflow-hidden">
            <Image src={image} alt={title} fill className="object-cover" />
          </motion.div>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
        reverse ? 'md:grid-cols-2' : ''
      }`}
    >
      <motion.div variants={itemVariants} className={reverse ? 'md:order-2' : ''}>
        <motion.h2 variants={itemVariants} className="headline-2 mb-6">
          {title}
        </motion.h2>
        <motion.p variants={itemVariants} className="subtitle">
          {description}
        </motion.p>
      </motion.div>
      {image && (
        <motion.div
          variants={itemVariants}
          className={`relative aspect-square rounded-2xl overflow-hidden ${
            reverse ? 'md:order-1' : ''
          }`}
        >
          <Image src={image} alt={title} fill className="object-cover" />
        </motion.div>
      )}
    </motion.div>
  );
};

export default CaseStudySection;
