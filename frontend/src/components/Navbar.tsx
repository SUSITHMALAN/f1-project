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
      background: '#0a0a0a',
      borderBottom: '1px solid #1f1f1f',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      fontFamily: "'Barlow Condensed', sans-serif",
    }}>
      {/* Red top stripe */}
      <div style={{ height: 3, background: 'linear-gradient(90deg, #e10600 0%, #ff4444 50%, #e10600 100%)' }} />

      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 60,
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32,
            height: 32,
            background: '#e10600',
            clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{ color: '#fff', fontWeight: 900, fontSize: 14, letterSpacing: '-1px', paddingRight: 4 }}>F1</span>
          </div>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: 18, letterSpacing: 2, textTransform: 'uppercase' }}>
            Pit<span style={{ color: '#e10600' }}>Wall</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {NAV_LINKS.map(({ path, label }) => {
            const active = pathname === path;
            return (
              <Link
                key={path}
                to={path}
                style={{
                  color: active ? '#fff' : '#888',
                  textDecoration: 'none',
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  padding: '6px 16px',
                  borderRadius: 2,
                  background: active ? '#1a1a1a' : 'transparent',
                  borderBottom: active ? '2px solid #e10600' : '2px solid transparent',
                  transition: 'all 0.15s',
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Season badge */}
        <div style={{
          background: '#e10600',
          color: '#fff',
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: 2,
          padding: '4px 12px',
          clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
          textTransform: 'uppercase',
        }}>
          2026 Season
        </div>
      </div>
    </nav>
  );
}