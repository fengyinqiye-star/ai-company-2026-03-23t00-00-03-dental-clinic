import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { services } from '@/data/services';
import SectionTitle from '@/components/ui/SectionTitle';
import PriceTable from '@/components/ui/PriceTable';
import CTABanner from '@/components/sections/CTABanner';
import FadeIn from '@/components/animation/FadeIn';
import CTAButton from '@/components/ui/CTAButton';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type Props = {
  params: { slug: string };
};

export function generateMetadata({ params }: Props): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};

  return {
    title: service.title,
    description: `${service.title} - ${service.overview.slice(0, 120)}`,
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title={service.title} subtitle={service.slug.charAt(0).toUpperCase() + service.slug.slice(1)} />

          {/* Overview */}
          <FadeIn className="mx-auto max-w-3xl">
            <div className="mb-12 flex items-center justify-center">
              <div className="flex h-48 w-full items-center justify-center rounded-card bg-mint-50 text-mint-300">
                <svg className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span className="sr-only">{service.imageAlt}</span>
              </div>
            </div>
            <p className="mb-12 text-center leading-relaxed text-text-secondary">{service.overview}</p>
          </FadeIn>

          {/* Treatments */}
          <FadeIn className="mx-auto max-w-3xl" delay={0.1}>
            <h3 className="mb-6 text-xl font-bold text-text-primary">治療内容</h3>
            <div className="space-y-6">
              {service.treatments.map((treatment, i) => (
                <div key={i} className="rounded-card border border-gray-100 bg-white p-6 shadow-card">
                  <h4 className="mb-2 font-bold text-text-primary">{treatment.title}</h4>
                  <p className="text-sm leading-relaxed text-text-secondary">{treatment.description}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Treatment Flow */}
          {service.flow && (
            <FadeIn className="mx-auto mt-12 max-w-3xl" delay={0.2}>
              <h3 className="mb-6 text-xl font-bold text-text-primary">治療の流れ</h3>
              <div className="space-y-4">
                {service.flow.map((step) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-mint-500 text-sm font-bold text-white">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary">{step.title}</h4>
                      <p className="mt-1 text-sm text-text-secondary">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}

          {/* Symptoms */}
          {service.symptoms && (
            <FadeIn className="mx-auto mt-12 max-w-3xl" delay={0.3}>
              <h3 className="mb-6 text-xl font-bold text-text-primary">こんな症状の方へ</h3>
              <ul className="space-y-2">
                {service.symptoms.map((symptom, i) => (
                  <li key={i} className="flex items-center gap-3 text-text-secondary">
                    <span className="h-2 w-2 flex-shrink-0 rounded-full bg-mint-400" />
                    {symptom}
                  </li>
                ))}
              </ul>
            </FadeIn>
          )}

          {/* Prices */}
          {service.prices && service.prices.length > 0 && (
            <FadeIn className="mx-auto mt-12 max-w-3xl" delay={0.3}>
              <h3 className="mb-6 text-xl font-bold text-text-primary">費用目安</h3>
              <PriceTable items={service.prices} />
            </FadeIn>
          )}

          {/* CTA */}
          <FadeIn className="mt-12 text-center" delay={0.4}>
            <CTAButton href="/reservation" size="lg">
              {service.ctaText}
            </CTAButton>
          </FadeIn>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
