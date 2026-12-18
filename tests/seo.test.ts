// File: /tests/seo.test.ts v1.7.7
import { describe, expect, it } from 'vitest';
import { SITE_NAME, SITE_URL } from '../app/lib/site';
import robots from '../app/robots';
import sitemap from '../app/sitemap';
import { GET as getLlmsTxt } from '../app/llms.txt/route';

describe('SEO/GEO 路由', () => {
  it('SITE_URL 无尾部斜杠且使用 https', () => {
    expect(SITE_URL.startsWith('https://')).toBe(true);
    expect(SITE_URL.endsWith('/')).toBe(false);
  });

  it('robots 指向 sitemap', () => {
    const result = robots();
    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
    expect(result.host).toBe(SITE_URL);
  });

  it('sitemap 包含首页绝对地址', () => {
    const entries = sitemap();
    expect(entries).toHaveLength(1);
    expect(entries[0].url).toBe(`${SITE_URL}/`);
  });

  it('llms.txt 返回站点摘要与地址', async () => {
    const response = await getLlmsTxt();
    expect(response.headers.get('Content-Type')).toContain('text/plain');
    const text = await response.text();
    expect(text).toContain(`# ${SITE_NAME}`);
    expect(text).toContain(SITE_URL);
    expect(text).toContain(`${SITE_URL}/sitemap.xml`);
  });
});
