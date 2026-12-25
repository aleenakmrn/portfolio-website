'use client';

import { useRef, useState, type PointerEvent } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useFinePointer } from './useFinePointer';

export default function ProjectMedia({
  image,
  alt,
  objectPosition = 'center',
  priority = false,
}: {
  image: StaticImageData;
  alt: string;
  objectPosition?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const reduceMotion = useReducedMotion();
  const enabled = finePointer && !reduceMotion;
  const [hovered, setHovered] = useState(false);

  const badgeX = useMotionValue(0);
  const badgeY = useMotionValue(0);
  const smoothBadgeX = useSpring(badgeX, { stiffness: 320, damping: 28, mass: 0.35 });
  const smoothBadgeY = useSpring(badgeY, { stiffness: 320, damping: 28, mass: 0.35 });

  const photoX = useMotionValue(0);
  const photoY = useMotionValue(0);
  const smoothPhotoX = useSpring(photoX, { stiffness: 160, damping: 20, mass: 0.5 });
  const smoothPhotoY = useSpring(photoY, { stiffness: 160, damping: 20, mass: 0.5 });

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (!enabled || !ref.current || event.pointerType === 'touch') return;
    const rect = ref.current.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    badgeX.set(localX);
    badgeY.set(localY);
    photoX.set(((localX / rect.width) - 0.5) * -16);
    photoY.set(((localY / rect.height) - 0.5) * -12);
  }

  function handleEnter(event: PointerEvent<HTMLDivElement>) {
    if (!enabled || event.pointerType === 'touch') return;
    setHovered(true);
  }

  function handleLeave() {
    setHovered(false);
    photoX.set(0);
    photoY.set(0);
  }

  return (
    <div
      ref={ref}
      className="editorial-project-media"
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
    >
      <motion.div
        className="editorial-project-photo-wrap"
        style={enabled ? { x: smoothPhotoX, y: smoothPhotoY } : undefined}
      >
        <Image
          src={image}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 760px) 100vw, 50vw"
          className="editorial-project-photo"
          style={{ objectPosition }}
        />
      </motion.div>

      <AnimatePresence>
        {enabled && hovered && (
          <motion.span
            aria-hidden="true"
            className="editorial-project-badge"
            style={{ x: smoothBadgeX, y: smoothBadgeY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <span className="editorial-project-badge-inner">
              <span>View case</span>
              <span aria-hidden="true">↗</span>
            </span>
          </motion.span>
        )}
      </AnimatePresence>

      <span className="editorial-project-shade" aria-hidden="true" />
    </div>
  );
}
