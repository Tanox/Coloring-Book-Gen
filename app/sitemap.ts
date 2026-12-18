// File: /app/sitemap.ts v1.7.7
import type { MetadataRoute } from 'next';
import { SITE_URL } from './lib/site';

/** 生成 /sitemap.xml：站点为单页应用，入口为首页。 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
