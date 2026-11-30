import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = siteConfig.domain.replace(/\/$/, '');
  const lastModified = new Date('2026-11-30');

  return [
    {
      url: `${domain}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${domain}/kolathur-constituency`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${domain}/know-kolathur`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];
}
