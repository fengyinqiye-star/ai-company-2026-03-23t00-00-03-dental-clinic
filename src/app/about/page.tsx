import type { Metadata } from 'next';
import SectionTitle from '@/components/ui/SectionTitle';
import GalleryGrid from '@/components/ui/GalleryGrid';
import FadeIn from '@/components/animation/FadeIn';
import SlideIn from '@/components/animation/SlideIn';
import CTABanner from '@/components/sections/CTABanner';
import { directorProfile, galleryImages } from '@/data/clinic';

export const metadata: Metadata = {
  title: '医院紹介',
  description:
    'なかむら歯科クリニックの院長紹介・医院理念・院内ギャラリー。患者さまの笑顔を守るため、丁寧な歯科医療を提供しています。',
};

export default function AboutPage() {
  return (
    <>
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="医院紹介" subtitle="About Us" />

          {/* Director Profile */}
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <SlideIn direction="left">
                <div className="flex h-80 items-center justify-center rounded-card bg-mint-50 text-mint-300">
                  <svg
                    className="h-24 w-24"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span className="sr-only">院長 {directorProfile.name}</span>
                </div>
              </SlideIn>

              <SlideIn direction="right">
                <div>
                  <p className="mb-1 text-sm text-mint-500">{directorProfile.title}</p>
                  <h3 className="mb-4 text-2xl font-bold text-text-primary">
                    {directorProfile.name}
                  </h3>
                  {directorProfile.greeting.split('\n\n').map((paragraph, i) => (
                    <p
                      key={i}
                      className="mb-4 text-sm leading-relaxed text-text-secondary"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </SlideIn>
            </div>

            {/* Career */}
            <FadeIn className="mt-12" delay={0.2}>
              <h3 className="mb-4 text-lg font-bold text-text-primary">経歴</h3>
              <ul className="space-y-2">
                {directorProfile.career.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-text-secondary">
                    <span className="h-2 w-2 flex-shrink-0 rounded-full bg-mint-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>

            {/* Philosophy */}
            <FadeIn className="mt-12" delay={0.3}>
              <div className="rounded-card bg-mint-50 p-8">
                <h3 className="mb-4 text-lg font-bold text-text-primary">医院理念</h3>
                <p className="leading-relaxed text-text-secondary">{directorProfile.philosophy}</p>
              </div>
            </FadeIn>

            {/* Staff */}
            <FadeIn className="mt-12" delay={0.3}>
              <h3 className="mb-4 text-lg font-bold text-text-primary">スタッフ紹介</h3>
              <div className="flex h-64 items-center justify-center rounded-card bg-mint-50 text-mint-300">
                <svg
                  className="h-20 w-20"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                当院にはスタッフ10名が在籍しています。歯科医師、歯科衛生士、歯科助手、受付スタッフがチームとなって、患者さまのお口の健康をサポートしています。皆さまのご来院を笑顔でお待ちしております。
              </p>
            </FadeIn>

            {/* Gallery */}
            <FadeIn className="mt-12" delay={0.4}>
              <h3 className="mb-6 text-lg font-bold text-text-primary">院内ギャラリー</h3>
              <GalleryGrid images={galleryImages} />
            </FadeIn>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
