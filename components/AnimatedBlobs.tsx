'use client';
import { motion } from 'framer-motion';

interface AnimatedBlobsProps {
  count?: number;
  className?: string;
}

const AnimatedBlobs: React.FC<AnimatedBlobsProps> = ({ count = 3, className = '' }) => {
  const blobs = Array.from({ length: count }, (_, i) => i);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {blobs.map((i) => (
        <motion.div
          key={i}
          className={`blob-${(i % 3) + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          style={{
            top: `${Math.random() * 50 - 25}%`,
            left: `${Math.random() * 50 - 25}%`,
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBlobs;
