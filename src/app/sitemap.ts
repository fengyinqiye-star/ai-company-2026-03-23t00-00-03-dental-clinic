import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nakamura-dental.vercel.app';

  const pages = [
    { url: '', priority: 1.0 },
    { url: '/services', priority: 0.9 },
    { url: '/services/general', priority: 0.8 },
    { url: '/services/pediatric', priority: 0.8 },
    { url: '/services/orthodontics', priority: 0.8 },
    { url: '/services/whitening', priority: 0.8 },
    { url: '/about', priority: 0.7 },
    { url: '/equipment', priority: 0.6 },
    { url: '/access', priority: 0.8 },
    { url: '/faq', priority: 0.6 },
    { url: '/reservation', priority: 0.9 },
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: page.priority,
  }));
}
