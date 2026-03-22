'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Stethoscope,
  Baby,
  Smile,
  Sparkles,
} from 'lucide-react';
import { staggerItemVariants } from '@/components/animation/StaggerContainer';

type ServiceCardProps = {
  title: string;
  description: string;
  icon: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  Baby,
  Smile,
  Sparkles,
};

export default function ServiceCard({
  title,
  description,
  icon,
  href,
  imageSrc,
  imageAlt,
}: ServiceCardProps) {
  const IconComponent = iconMap[icon];

  return (
    <motion.div variants={staggerItemVariants}>
      <Link
        href={href}
        className="group block overflow-hidden rounded-card bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover"
      >
        {imageSrc ? (
          <div className="relative h-48 w-full bg-mint-100">
            <div className="flex h-full items-center justify-center text-mint-400">
              {IconComponent && <IconComponent className="h-16 w-16" />}
            </div>
            <span className="sr-only">{imageAlt}</span>
          </div>
        ) : (
          <div className="flex justify-center pb-2 pt-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-50 text-mint-500 transition-colors group-hover:bg-mint-100">
              {IconComponent && <IconComponent className="h-8 w-8" />}
            </div>
          </div>
        )}
        <div className="p-6">
          <h3 className="mb-2 text-center text-lg font-bold text-text-primary">{title}</h3>
          <p className="text-center text-sm leading-relaxed text-text-secondary">{description}</p>
          <p className="mt-4 text-center text-sm font-medium text-mint-500 transition-colors group-hover:text-mint-600">
            {imageSrc ? '詳しく見る' : ''} &rarr;
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
