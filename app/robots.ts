import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', '*'],
        allow: ['/', '/sitemap.xml'],
        disallow: ['/api/', '/dashboard/', '/settings/'],
      },
    ],
    sitemap: 'https://buildlog-three.vercel.app/sitemap.xml',
  };
}