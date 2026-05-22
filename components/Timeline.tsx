'use client';
import { motion } from 'framer-motion';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="space-y-8 md:space-y-12"
    >
      {items.map((item, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          className="flex gap-6 md:gap-8"
        >
          {/* Timeline dot */}
          <div className="flex flex-col items-center">
            <motion.div
              className="w-3 h-3 rounded-full bg-gradient-to-br from-lavender-400 to-baby-pink-400"
              whileInView={{
                scale: [1, 1.3, 1],
                transition: { duration: 0.5 },
              }}
              viewport={{ once: true }}
            />
            {index < items.length - 1 && (
              <div className="w-0.5 h-20 md:h-24 bg-gradient-to-b from-lavender-400/50 to-transparent mt-4" />
            )}
          </div>

          {/* Content */}
          <div className="pb-4 md:pb-8 flex-1">
            <span className="label-small">{item.year}</span>
            <h3 className="headline-3 mt-2 mb-2 text-dark-gray dark:text-cream">
              {item.title}
            </h3>
            <p className="subtitle">{item.description}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Timeline;
