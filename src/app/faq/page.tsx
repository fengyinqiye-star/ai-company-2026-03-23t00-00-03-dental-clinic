import type { Metadata } from 'next';
import SectionTitle from '@/components/ui/SectionTitle';
import FAQAccordion from '@/components/ui/FAQAccordion';
import FadeIn from '@/components/animation/FadeIn';
import CTABanner from '@/components/sections/CTABanner';
import JsonLd from '@/components/seo/JsonLd';
import { faqData } from '@/data/faq';

export const metadata: Metadata = {
  title: 'よくある質問',
  description:
    'なかむら歯科クリニックへのよくある質問。診療内容、予約方法、費用についてお答えします。',
};

export default function FAQPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.flatMap((category) =>
      category.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      }))
    ),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="よくある質問" subtitle="FAQ" />

          <div className="mx-auto max-w-3xl">
            {faqData.map((category, i) => (
              <FadeIn key={i} delay={i * 0.1} className="mb-10">
                <h3 className="mb-4 text-lg font-bold text-text-primary">{category.category}</h3>
                <div className="rounded-card bg-white p-4 shadow-card lg:p-6">
                  {category.items.map((item, j) => (
                    <FAQAccordion
                      key={j}
                      question={item.question}
                      answer={item.answer}
                    />
                  ))}
                </div>
              </FadeIn>
            ))}

            <FadeIn delay={0.3} className="mt-12 text-center">
              <p className="mb-4 text-text-secondary">
                その他ご不明点はお気軽にお問い合わせください
              </p>
            </FadeIn>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
