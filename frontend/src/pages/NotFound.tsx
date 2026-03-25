import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div style={{
      background: '#080808',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      fontFamily: "'Barlow Condensed', sans-serif",
      color: '#fff',
      padding: 24,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Grid bg */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Big 404 */}
      <div style={{
        fontSize: 'clamp(120px, 25vw, 200px)',
        fontWeight: 900,
        lineHeight: 1,
        color: '#0f0f0f',
        letterSpacing: -8,
        userSelect: 'none',
        position: 'relative',
        marginBottom: -20,
      }}>
        404
      </div>

      {/* Red stripe */}
      <div style={{
        width: 80, height: 4,
        background: '#e10600',
        marginBottom: 32,
        clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
      }} />

      <div style={{
        fontSize: 'clamp(28px, 6vw, 42px)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 2,
        marginBottom: 16,
      }}>
        Out of Bounds
      </div>

      <p style={{
        fontSize: 16,
        color: '#555',
        fontFamily: "'Barlow', sans-serif",
        fontWeight: 400,
        maxWidth: 380,
        lineHeight: 1.6,
        marginBottom: 40,
      }}>
        This page doesn't exist — you've gone past the track limits. Let's get you back on circuit.
      </p>

      <Link to="/" style={{
        background: '#e10600',
        color: '#fff',
        textDecoration: 'none',
        fontSize: 13,
        fontWeight: 800,
        letterSpacing: 3,
        textTransform: 'uppercase',
        padding: '14px 36px',
        clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
        transition: 'opacity 0.15s',
      }}>
        ← Return to Pits
      </Link>

      <div style={{
        position: 'absolute',
        bottom: 40,
        fontSize: 11,
        color: '#1f1f1f',
        letterSpacing: 4,
        textTransform: 'uppercase',
      }}>
        PitWall — F1 Analytics
      </div>
    </div>
  );
}