'use client';

import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useFinePointer } from './useFinePointer';

export default function SpotlightPanel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const reduceMotion = useReducedMotion();
  const enabled = finePointer && !reduceMotion;
  const [active, setActive] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 150, damping: 22, mass: 0.45 });
  const smoothY = useSpring(y, { stiffness: 150, damping: 22, mass: 0.45 });
  const glow = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(236, 82, 155, 0.34), transparent 66%)`;

  function positionGlow(event: PointerEvent<HTMLDivElement>) {
    if (!enabled || !ref.current || event.pointerType === 'touch') return;
    const rect = ref.current.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  }

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    positionGlow(event);
  }

  function handleEnter(event: PointerEvent<HTMLDivElement>) {
    if (!enabled || event.pointerType === 'touch') return;
    positionGlow(event);
    setActive(true);
  }

  return (
    <div
      ref={ref}
      className={className ? `editorial-spotlight ${className}` : 'editorial-spotlight'}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={() => setActive(false)}
    >
      <motion.div
        aria-hidden="true"
        className="editorial-spotlight-glow"
        style={{ background: glow }}
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      />
      <div className="editorial-spotlight-content">{children}</div>
    </div>
  );
}
