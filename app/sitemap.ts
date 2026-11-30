import type { MetadataRoute } from 'next';

const base = 'https://webdesignspectrum.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/seo-friendly-web-design`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
  ];
}
