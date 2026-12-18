// File: /app/opengraph-image.tsx v1.7.7
import { ImageResponse } from 'next/og';
import { SITE_DESCRIPTION, SITE_TITLE } from './lib/site';

export const alt = SITE_TITLE;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** 生成 1200x630 的默认 Open Graph 分享图（不依赖外部字体网络）。 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#fff7ed',
          color: '#1f2937',
        }}
      >
        <div style={{ fontSize: 28, color: '#ea580c', marginBottom: 24 }}>
          AI Coloring Book Generator
        </div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>{SITE_TITLE}</div>
        <div style={{ fontSize: 34, color: '#4b5563', marginTop: 32 }}>{SITE_DESCRIPTION}</div>
      </div>
    ),
    { ...size }
  );
}
