'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InteractiveHeroHeader() {
  const facts = [
    'thoughtful digital experiences that reduce friction and create clarity.',
    'whimsical interfaces that bring joy to everyday interactions.',
    'accessible systems that work for everyone, everywhere.',
    'experimental UIs that push the boundaries of digital creativity.',
    'with intention, research, and a little bit of Y2K nostalgia.',
    'solutions that are beautiful, intuitive, and deeply human.',
    'for neurodivergent users and accessibility-first thinking.',
    'experiences that reduce cognitive load and create clarity.',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!isHovering) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % facts.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isHovering]);

  const resetOnLeave = () => {
    setIsHovering(false);
    setCurrentIndex(0);
  };

  return (
    <motion.h1
      className="headline-1 mb-8 max-w-5xl cursor-pointer transition-all duration-300 hover:scale-105"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={resetOnLeave}
      onTouchStart={() => setIsHovering(true)}
      onTouchEnd={resetOnLeave}
    >
      Designing{' '}
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="inline-block"
        >
          {facts[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </motion.h1>
  );
}
