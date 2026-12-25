'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export default function CaseStudyProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 170, damping: 28, mass: 0.4 });

  return (
    <motion.div
      aria-hidden="true"
      className="case-progress"
      style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
    />
  );
}
