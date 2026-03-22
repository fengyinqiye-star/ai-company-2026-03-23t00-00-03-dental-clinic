import type { Metadata } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileBar from '@/components/layout/MobileBar';
import JsonLd from '@/components/seo/JsonLd';
import { clinicInfo, siteUrl } from '@/data/clinic';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-noto-sans-jp',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'なかむら歯科クリニック | 地域のかかりつけ歯科医院',
    template: '%s | なかむら歯科クリニック',
  },
  description:
    '渋谷区の歯科医院「なかむら歯科クリニック」。一般歯科・小児歯科・矯正歯科・ホワイトニング。痛みの少ない治療、丁寧なカウンセリング。WEB予約24時間受付。',
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: 'なかむら歯科クリニック',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

const dentistJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: clinicInfo.name,
  image: `${siteUrl}/og-image.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: clinicInfo.address,
    addressLocality: '渋谷区',
    addressRegion: '東京都',
    postalCode: clinicInfo.postalCode,
    addressCountry: 'JP',
  },
  telephone: clinicInfo.telephone,
  url: siteUrl,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Wednesday'],
      opens: '09:00',
      closes: '12:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  medicalSpecialty: ['一般歯科', '小児歯科', '矯正歯科', 'ホワイトニング'],
  priceRange: '保険診療対応',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <JsonLd data={dentistJsonLd} />
        <Header />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
