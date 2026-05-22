'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  items: string[];
  speed?: number;
  reverse?: boolean;
  gap?: number;
}

const Marquee: React.FC<MarqueeProps> = ({
  items,
  speed = 40,
  reverse = false,
  gap = 40,
}) => {
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden w-full py-8 relative">
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: reverse ? '100%' : '-100%' }}
        transition={{
          duration: speed,
          ease: 'linear',
          repeat: Infinity,
        }}
        className="flex gap-12 whitespace-nowrap will-change-transform"
      >
        {duplicatedItems.map((item, idx) => (
          <div key={idx} className="flex-shrink-0">
            <span className="headline-2 text-off-white tracking-tighter">
              {item}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
