// File: /app/lib/site.ts v1.7.7
/**
 * 站点公开基础 URL：优先读取 NEXT_PUBLIC_SITE_URL，缺失时回退到占位域名。
 * 部署时在环境变量中设置真实域名即可，无需改动代码。
 */
const FALLBACK_SITE_URL = 'https://colormyworld.example.com';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_SITE_URL).replace(/\/+$/, '');
export const SITE_NAME = 'ColorMyWorld';
export const SITE_TITLE = 'ColorMyWorld — AI Coloring Book Generator';
export const SITE_DESCRIPTION =
  'Turn your imagination into beautiful printable coloring pages and personalized stories for kids with AI.';
