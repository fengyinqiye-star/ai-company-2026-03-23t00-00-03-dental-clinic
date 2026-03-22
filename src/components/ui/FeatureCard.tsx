'use client';

import { motion } from 'framer-motion';
import { Heart, MessageCircle, Shield } from 'lucide-react';
import { staggerItemVariants } from '@/components/animation/StaggerContainer';

type FeatureCardProps = {
  number: number;
  title: string;
  description: string;
  icon: string;
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  MessageCircle,
  Shield,
};

export default function FeatureCard({ number, title, description, icon }: FeatureCardProps) {
  const IconComponent = iconMap[icon];

  return (
    <motion.div
      variants={staggerItemVariants}
      className="rounded-card bg-white p-8 shadow-card"
    >
      <div className="mb-4 flex items-center gap-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-500 text-lg font-bold text-white">
          {number}
        </span>
        {IconComponent && (
          <IconComponent className="h-6 w-6 text-mint-500" />
        )}
      </div>
      <h3 className="mb-3 text-lg font-bold text-text-primary">{title}</h3>
      <p className="text-sm leading-relaxed text-text-secondary">{description}</p>
    </motion.div>
  );
}
