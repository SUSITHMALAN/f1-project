import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/predict', label: 'Predict' },
  { path: '/historical', label: 'Historical' },
];

export function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav style={{
      background: 'rgba(6, 6, 8, 0.92)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid #1e1e2a',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      fontFamily: "'Barlow Condensed', sans-serif",
    }}>
      {/* Top red stripe with gradient */}
      <div style={{
        height: 2,
        background: 'linear-gradient(90deg, transparent 0%, #e10600 30%, #ff4444 60%, #e10600 80%, transparent 100%)',
      }} />

      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 58,
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 34,
            height: 34,
            background: '#e10600',
            clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{ color: '#fff', fontWeight: 900, fontSize: 14, letterSpacing: '-1px', paddingRight: 4 }}>F1</span>
          </div>
          <div>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 17, letterSpacing: 3, textTransform: 'uppercase' }}>
              Pit<span style={{ color: '#e10600' }}>Wall</span>
            </span>
            <div style={{ fontSize: 8, color: '#333', letterSpacing: 4, textTransform: 'uppercase', marginTop: -2 }}>Analytics Platform</div>
          </div>
        </Link>

        {/* Nav Links */}
        <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {NAV_LINKS.map(({ path, label }) => {
            const active = pathname === path || (path === '/' && pathname === '/');
            return (
              <Link
                key={path}
                to={path}
                style={{
                  color: active ? '#fff' : '#55556a',
                  textDecoration: 'none',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 2.5,
                  textTransform: 'uppercase',
                  padding: '6px 18px',
                  borderRadius: 2,
                  background: active ? 'rgba(225, 6, 0, 0.1)' : 'transparent',
                  borderBottom: active ? '2px solid #e10600' : '2px solid transparent',
                  transition: 'all 0.15s',
                  position: 'relative',
                }}
                onMouseEnter={e => {
                  if (!active) {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#ccccdd';
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#55556a';
                  }
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Season badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 2,
            color: '#e10600',
            textTransform: 'uppercase',
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#e10600',
              animation: 'pulse-red 2s ease-in-out infinite',
            }} />
            Live · 2026 Season
          </div>
        </div>
      </div>
    </nav>
  );
}