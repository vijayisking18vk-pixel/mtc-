import { siteConfig } from '@/config/site';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/assets/private/'],
      },
    ],
    sitemap: `${siteConfig.domain}/sitemap.xml`,
  };
}
