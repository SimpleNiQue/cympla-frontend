import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Cympla - Technology, Simplified'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const logoUrl = new URL('/images/cympla-logo.png', 'https://cymplatech.com').toString()

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0a0a0a',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top: Logo + name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <img
            src={logoUrl}
            width={56}
            height={56}
            style={{ borderRadius: '50%', objectFit: 'cover' }}
          />
          <span style={{ fontSize: 32, fontWeight: 700, color: '#ffffff' }}>
            Cympla
          </span>
        </div>

        {/* Middle: Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1,
              color: '#ffffff',
              letterSpacing: '-2px',
            }}
          >
            Technology,
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: '-2px',
              background: 'linear-gradient(90deg, #1a8cff, #00d4ff)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Simplified.
          </div>
        </div>

        {/* Bottom: Tagline */}
        <div style={{ fontSize: 24, color: '#888888' }}>
          cymplatech.com
        </div>
      </div>
    ),
    { ...size }
  )
}
