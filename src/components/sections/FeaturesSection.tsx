'use client';

import SectionTitle from '@/components/ui/SectionTitle';
import FeatureCard from '@/components/ui/FeatureCard';
import StaggerContainer from '@/components/animation/StaggerContainer';
import { features } from '@/data/features';

export default function FeaturesSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionTitle title="3つのこだわり" subtitle="Our Features" />
        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {features.map((feature) => (
            <FeatureCard
              key={feature.number}
              number={feature.number}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
