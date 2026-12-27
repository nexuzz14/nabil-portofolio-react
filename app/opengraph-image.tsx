import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Muhammad Nabil Cahya Firdaus — Full Stack Developer'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#020817',
          backgroundImage:
            'radial-gradient(circle at 80% 15%, rgba(59, 130, 246, 0.22), transparent 50%), linear-gradient(to right, rgba(148, 163, 184, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.07) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
          padding: '64px 72px',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, fontWeight: 700 }}>
            <span>nabil</span>
            <span style={{ color: '#3b82f6' }}>.dev</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 18px',
              borderRadius: 999,
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              color: '#34d399',
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            <span>●</span>
            <span>Open to Remote Roles</span>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 24, color: '#94a3b8', letterSpacing: 1 }}>
            Muhammad Nabil Cahya Firdaus
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
            }}
          >
            <span style={{ color: '#3b82f6' }}>Full Stack Developer</span>
            <span>&amp; Backend Architect</span>
          </div>
          <div style={{ fontSize: 24, color: '#94a3b8', maxWidth: 920, lineHeight: 1.45 }}>
            Building reliable REST APIs, multi-marketplace integrations, and production web
            applications.
          </div>
        </div>

        {/* Bottom tech stack & domain */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            paddingTop: 24,
          }}
        >
          <div style={{ display: 'flex', gap: 12 }}>
            {['Laravel', 'NestJS', 'React', 'Next.js', 'PostgreSQL', 'Supabase'].map((tech) => (
              <div
                key={tech}
                style={{
                  padding: '6px 14px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(30, 41, 59, 0.85)',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  color: '#cbd5e1',
                  fontSize: 18,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 20, color: '#64748b' }}>nabilcf.my.id</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
