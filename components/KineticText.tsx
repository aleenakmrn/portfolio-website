'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

interface KineticTextProps {
  text: string;
  className?: string;
  splitByWord?: boolean;
}

const KineticText: React.FC<KineticTextProps> = ({
  text,
  className = '',
  splitByWord = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const chars = ref.current.querySelectorAll('span');
    gsap.fromTo(
      chars,
      {
        opacity: 0,
        y: 20,
        rotation: -5,
      },
      {
        opacity: 1,
        y: 0,
        rotation: 0,
        duration: 0.6,
        stagger: 0.03,
        ease: 'expo.out',
      }
    );
  }, []);

  const characters = splitByWord
    ? text.split(' ')
    : text.split('');

  return (
    <div ref={ref} className={`${className}`}>
      {splitByWord
        ? characters.map((word, wordIdx) => (
            <div key={wordIdx} className="inline">
              {word.split('').map((char, charIdx) => (
                <span key={charIdx} className="inline-block">
                  {char}
                </span>
              ))}
              <span className="inline-block">&nbsp;</span>
            </div>
          ))
        : characters.map((char, idx) => (
            <span key={idx} className="inline-block">
              {char}
            </span>
          ))}
    </div>
  );
};

export default KineticText;
