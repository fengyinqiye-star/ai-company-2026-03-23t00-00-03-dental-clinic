'use client';

import SectionTitle from '@/components/ui/SectionTitle';
import ServiceCard from '@/components/ui/ServiceCard';
import StaggerContainer from '@/components/animation/StaggerContainer';
import { services } from '@/data/services';

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-bg-secondary">
      <div className="container-custom">
        <SectionTitle title="診療案内" subtitle="Services" />
        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              title={service.title}
              description={service.shortDescription}
              icon={service.icon}
              href={`/services/${service.slug}`}
            />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
