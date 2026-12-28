import type { MetadataRoute } from 'next';

const base = 'https://webdesignspectrum.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/seo-friendly-web-design`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/wyoming-web-design`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/mvp-development`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/ai-receptionist`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/portfolio`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
