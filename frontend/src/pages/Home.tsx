import { Link } from 'react-router-dom';

const STATS = [
  { value: '20', label: 'Grand Prix' },
  { value: '10', label: 'Teams' },
  { value: '20', label: 'Drivers' },
  { value: '24', label: 'Circuits' },
];

const FEATURES = [
  {
    icon: '◈',
    title: 'Race Predictions',
    description: 'ML-powered win probability for every Grand Prix. Input grid position, lap time data, and get real-time race outcome forecasts.',
    link: '/predict',
    cta: 'Run Prediction',
  },
  {
    icon: '◉',
    title: 'Historical Data',
    description: 'Explore race results, driver performances, and constructor standings across every season from 1950 to today.',
    link: '/historical',
    cta: 'Browse History',
  },
  {
    icon: '◐',
    title: 'Lap Time Analysis',
    description: 'Visualize qualifying and race pace, compare drivers head-to-head, and identify performance trends across circuits.',
    link: '/historical',
    cta: 'Analyze Laps',
  },
];

export function Home() {
  return (
    <div style={{ background: '#080808', minHeight: '100vh', fontFamily: "'Barlow Condensed', sans-serif", color: '#fff' }}>

      {/* Hero */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '100px 24px 80px',
        textAlign: 'center',
      }}>
        {/* Grid background */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }} />
        {/* Radial glow */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(225,6,0,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto' }}>
          <div style={{
            display: 'inline-block',
            background: '#e10600',
            color: '#fff',
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: 4,
            padding: '4px 16px',
            textTransform: 'uppercase',
            marginBottom: 28,
            clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
          }}>
            2026 Formula 1 Season
          </div>

          <h1 style={{
            fontSize: 'clamp(52px, 10vw, 96px)',
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: -2,
            margin: '0 0 24px',
            textTransform: 'uppercase',
          }}>
            RACE<br />
            <span style={{ color: '#e10600', WebkitTextStroke: '1px #e10600' }}>INTELLIGENCE</span>
          </h1>

          <p style={{
            fontSize: 18,
            color: '#999',
            maxWidth: 520,
            margin: '0 auto 48px',
            lineHeight: 1.5,
            fontFamily: "'Barlow', sans-serif",
            fontWeight: 400,
          }}>
            Predictive analytics and historical insights for Formula 1. Built on real race data, powered by machine learning.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/predict" style={{
              background: '#e10600',
              color: '#fff',
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: 'uppercase',
              padding: '14px 32px',
              clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
              transition: 'opacity 0.15s',
            }}>
              Predict Winner →
            </Link>
            <Link to="/historical" style={{
              background: 'transparent',
              color: '#fff',
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: 'uppercase',
              padding: '14px 32px',
              border: '1px solid #333',
              transition: 'border-color 0.15s',
            }}>
              Historical Data
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
        background: '#0d0d0d',
        padding: '32px 24px',
      }}>
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 24,
          textAlign: 'center',
        }}>
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <div style={{ fontSize: 48, fontWeight: 900, color: '#e10600', lineHeight: 1 }}>{value}</div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', color: '#555', marginTop: 6 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: '#e10600', textTransform: 'uppercase', marginBottom: 12 }}>What we offer</div>
          <h2 style={{ fontSize: 42, fontWeight: 900, textTransform: 'uppercase', letterSpacing: -1, margin: 0 }}>The Full Picture</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 2 }}>
          {FEATURES.map(({ icon, title, description, link, cta }) => (
            <div key={title} style={{
              background: '#0d0d0d',
              padding: 40,
              border: '1px solid #1a1a1a',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: 2,
                background: 'linear-gradient(90deg, #e10600, transparent)',
              }} />
              <div style={{ fontSize: 32, color: '#e10600', marginBottom: 20, lineHeight: 1 }}>{icon}</div>
              <h3 style={{ fontSize: 22, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>{title}</h3>
              <p style={{ fontSize: 15, color: '#666', lineHeight: 1.7, fontFamily: "'Barlow', sans-serif", fontWeight: 400, marginBottom: 28 }}>{description}</p>
              <Link to={link} style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 3,
                color: '#e10600',
                textDecoration: 'none',
                textTransform: 'uppercase',
                borderBottom: '1px solid #e10600',
                paddingBottom: 2,
              }}>{cta} →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{
        textAlign: 'center',
        padding: '80px 24px',
        borderTop: '1px solid #1a1a1a',
        background: '#0d0d0d',
      }}>
        <h2 style={{ fontSize: 36, fontWeight: 900, textTransform: 'uppercase', marginBottom: 16 }}>
          Ready for the Next Race?
        </h2>
        <p style={{ color: '#666', fontSize: 16, marginBottom: 32, fontFamily: "'Barlow', sans-serif" }}>
          Select a circuit and let the model predict the outcome.
        </p>
        <Link to="/predict" style={{
          background: '#e10600',
          color: '#fff',
          textDecoration: 'none',
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 2,
          textTransform: 'uppercase',
          padding: '14px 40px',
          clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
        }}>
          Start Predicting →
        </Link>
      </section>
    </div>
  );
}