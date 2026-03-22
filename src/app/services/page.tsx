import type { Metadata } from 'next';
import SectionTitle from '@/components/ui/SectionTitle';
import ServiceCard from '@/components/ui/ServiceCard';
import StaggerContainer from '@/components/animation/StaggerContainer';
import CTABanner from '@/components/sections/CTABanner';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: '診療メニュー',
  description:
    'なかむら歯科クリニックの診療メニュー。一般歯科・小児歯科・矯正歯科・ホワイトニング。お口のお悩みに幅広く対応しています。',
};

export default function ServicesPage() {
  return (
    <>
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="診療メニュー" subtitle="Services" />
          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.shortDescription}
                icon={service.icon}
                href={`/services/${service.slug}`}
                imageSrc={service.imageSrc}
                imageAlt={service.imageAlt}
              />
            ))}
          </StaggerContainer>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
