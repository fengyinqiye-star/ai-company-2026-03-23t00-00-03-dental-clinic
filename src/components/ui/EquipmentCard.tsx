'use client';

import { motion } from 'framer-motion';
import { staggerItemVariants } from '@/components/animation/StaggerContainer';

type EquipmentCardProps = {
  name: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export default function EquipmentCard({
  name,
  description,
  imageAlt,
}: EquipmentCardProps) {
  return (
    <motion.div
      variants={staggerItemVariants}
      className="overflow-hidden rounded-card bg-white shadow-card"
    >
      <div className="flex h-48 items-center justify-center bg-mint-50 text-mint-300">
        <svg className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
        <span className="sr-only">{imageAlt}</span>
      </div>
      <div className="p-6">
        <h3 className="mb-3 text-lg font-bold text-text-primary">{name}</h3>
        <p className="text-sm leading-relaxed text-text-secondary">{description}</p>
      </div>
    </motion.div>
  );
}
