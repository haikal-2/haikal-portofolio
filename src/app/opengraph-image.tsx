import { ImageResponse } from 'next/og';
import { PROFILE } from '@/data/portfolio';

export const alt = `${PROFILE.fullName} — ${PROFILE.positioning}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0f0e0d',
        color: '#f4f1ec',
        padding: '72px 84px',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              border: '1px solid rgba(244,241,236,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              fontWeight: 700,
              color: '#c9a96e',
            }}
          >
            H
          </div>
          <span style={{ fontSize: '24px', fontWeight: 600, color: '#f4f1ec' }}>
            {PROFILE.shortName}
          </span>
        </div>
        <span style={{ fontSize: '20px', color: '#9e978d' }}>Bandung &amp; Bogor, ID</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <span style={{ fontSize: '26px', fontWeight: 600, color: '#c9a96e' }}>
          {PROFILE.positioning}
        </span>
        <span
          style={{
            fontSize: '64px',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          }}
        >
          {PROFILE.fullName}
        </span>
        <span
          style={{
            fontSize: '26px',
            lineHeight: 1.4,
            color: '#b8b1a6',
            maxWidth: '900px',
          }}
        >
          Next.js · TypeScript · PostgreSQL · FastAPI Hybrid RAG · Android Kotlin
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          borderTop: '1px solid rgba(244,241,236,0.14)',
          paddingTop: '24px',
          justifyContent: 'space-between',
          fontSize: '20px',
          color: '#9e978d',
        }}
      >
        <span>{PROFILE.institution}</span>
        <span>github.com/haikal-2</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
