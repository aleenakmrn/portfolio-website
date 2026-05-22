'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  layout?: 'full' | 'contained' | 'offset';
  size?: 'sm' | 'md' | 'lg';
}

const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  layout = 'contained',
  size = 'lg',
}) => {
  const sizeClasses = {
    sm: 'h-48 md:h-64',
    md: 'h-64 md:h-96',
    lg: 'h-96 md:h-[600px]',
  };

  const layoutClasses = {
    full: 'w-full',
    contained: 'max-w-4xl mx-auto',
    offset: 'max-w-4xl ml-auto mr-0',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={`${layoutClasses[layout]}`}
    >
      <div
        className={`${sizeClasses[size]} relative overflow-hidden group border-thin cursor-none`}
      >
        <motion.img
          src={src}
          alt={alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          whileHover={{ scale: 1.05 }}
        />
        <div className="absolute inset-0 border-thin pointer-events-none" />
      </div>
      {caption && (
        <p className="body-text mt-4 text-chrome/60 italic">{caption}</p>
      )}
    </motion.div>
  );
};

export default EditorialImage;
