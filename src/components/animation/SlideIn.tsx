'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

type SlideInProps = {
  children: ReactNode;
  direction?: 'left' | 'right';
  delay?: number;
  className?: string;
};

export default function SlideIn({
  children,
  direction = 'left',
  delay = 0,
  className,
}: SlideInProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: direction === 'left' ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
