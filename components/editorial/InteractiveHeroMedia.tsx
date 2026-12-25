'use client';

import { useRef, type PointerEvent } from 'react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useFinePointer } from './useFinePointer';

export default function InteractiveHeroMedia({
  image,
  alt,
  href,
  label,
  caption,
  objectPosition = '60% center',
}: {
  image: StaticImageData;
  alt: string;
  href: string;
  label: string;
  caption: string;
  objectPosition?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const finePointer = useFinePointer();
  const reduceMotion = useReducedMotion();
  const enabled = finePointer && !reduceMotion;

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 18, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 18, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, 1], [5.5, -5.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-6.5, 6.5]);
  const photoX = useTransform(smoothX, [0, 1], ['-1.8%', '1.8%']);
  const photoY = useTransform(smoothY, [0, 1], ['-1.8%', '1.8%']);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.55), transparent 62%)`;

  function handleMove(event: PointerEvent<HTMLAnchorElement>) {
    if (!enabled || !ref.current || event.pointerType === 'touch') return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  }

  function reset() {
    pointerX.set(0.5);
    pointerY.set(0.5);
  }

  return (
    <div className="editorial-hero-media">
      <motion.div
        className="editorial-hero-frame"
        style={enabled ? { rotateX, rotateY } : undefined}
      >
        <Link
          ref={ref}
          className="editorial-hero-media-link"
          href={href}
          aria-label={`${label} case study: ${caption}`}
          onPointerMove={handleMove}
          onPointerLeave={reset}
        >
          <motion.div
            className="editorial-hero-photo-wrap"
            style={enabled ? { x: photoX, y: photoY } : undefined}
          >
            <Image
              src={image}
              alt={alt}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
              className="editorial-hero-photo"
              style={{ objectPosition }}
            />
          </motion.div>
          {enabled && <motion.span aria-hidden="true" className="editorial-hero-glare" style={{ background: glare }} />}
          <span className="editorial-hero-tag">
            <span className="editorial-hero-tag-dot" aria-hidden="true" />
            {label}
          </span>
          <span className="editorial-hero-caption">
            {caption}
            <span aria-hidden="true"> ↗</span>
          </span>
        </Link>
      </motion.div>
    </div>
  );
}
