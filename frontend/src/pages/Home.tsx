import { Link } from 'react-router-dom';

const STATS = [
  { value: '20', label: 'Grand Prix', sub: 'races per season' },
  { value: '10', label: 'Teams', sub: 'constructors' },
  { value: '20', label: 'Drivers', sub: 'on the grid' },
  { value: '76+', label: 'Circuits', sub: 'in the database' },
];

const FEATURES = [
  {
    icon: '◈',
    tag: 'ML Model',
    title: 'Race Predictions',
    description: 'XGBoost-powered win probability engine trained on real FastF1 qualifying telemetry. Grid position, sector times, weather, and tyre life all feed the model.',
    link: '/predict',
    cta: 'Run Prediction',
    accent: '#e10600',
  },
  {
    icon: '◉',
    tag: 'Archive',
    title: 'Historical Data',
    description: 'Full race results, driver standings, and constructor data from 1950 to today. Filter by season, Grand Prix, and driver.',
    link: '/historical',
    cta: 'Browse History',
    accent: '#3671C6',
  },
  {
    icon: '◐',
    tag: 'Telemetry',
    title: 'Lap Time Analysis',
    description: 'Visualise how drivers traded pace across a Grand Prix. Identify pit windows, safety cars, and performance swings race by race.',
    link: '/historical',
    cta: 'Analyse Laps',
    accent: '#27F4D2',
  },
];

const TEAM_COLORS: Record<string, string> = {
  'Red Bull Racing': '#3671C6',
  'Ferrari': '#E8002D',
  'Mercedes': '#27F4D2',
  'McLaren': '#FF8000',
  'Aston Martin': '#358C75',
  'Alpine': '#0093CC',
  'Williams': '#64C4FF',
  'Kick Sauber': '#52E252',
  'RB': '#6692FF',
  'Haas': '#B6BABD',
};

function StatCard({ value, label, sub }: { value: string; label: string; sub: string }) {
  return (
    <div style={{
      padding: '28px 24px',
      background: '#0d0d12',
      border: '1px solid #1e1e2a',
      position: 'relative',
      overflow: 'hidden',
      animation: 'fade-in 0.5s ease',
    }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg, #e10600, transparent)',
      }} />
      <div style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 52,
        fontWeight: 900,
        lineHeight: 1,
        background: 'linear-gradient(135deg, #fff 0%, #888 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: 8,
      }}>{value}</div>
      <div style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: 3,
        textTransform: 'uppercase',
        color: '#fff',
        marginBottom: 4,
      }}>{label}</div>
      <div style={{ fontSize: 11, color: '#444455', fontFamily: "'Barlow', sans-serif" }}>{sub}</div>
    </div>
  );
}

function FeatureCard({ icon, tag, title, description, link, cta, accent }: typeof FEATURES[0]) {
  return (
    <div style={{
      background: '#0d0d12',
      border: '1px solid #1e1e2a',
      padding: 36,
      position: 'relative',
      overflow: 'hidden',
      transition: 'border-color 0.2s',
    }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = accent + '55')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = '#1e1e2a')}
    >
      {/* Accent top bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, ${accent}, transparent)`,
      }} />
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 200, height: 200,
        background: `radial-gradient(circle at top right, ${accent}08, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Tag */}
      <div style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: 3,
        textTransform: 'uppercase',
        color: accent,
        padding: '3px 8px',
        border: `1px solid ${accent}33`,
        background: `${accent}11`,
        display: 'inline-block',
        marginBottom: 20,
      }}>{tag}</div>

      <div style={{ fontSize: 32, marginBottom: 16, color: accent, lineHeight: 1 }}>{icon}</div>
      <h3 style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 24,
        fontWeight: 800,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 14,
        color: '#fff',
      }}>{title}</h3>
      <p style={{
        fontSize: 14,
        color: '#55556a',
        lineHeight: 1.8,
        fontFamily: "'Barlow', sans-serif",
        marginBottom: 28,
        fontWeight: 400,
      }}>{description}</p>
      <Link to={link} style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: 3,
        color: accent,
        textDecoration: 'none',
        textTransform: 'uppercase',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        borderBottom: `1px solid ${accent}55`,
        paddingBottom: 2,
        transition: 'gap 0.15s',
      }}
        onMouseEnter={e => (e.currentTarget.style.gap = '12px')}
        onMouseLeave={e => (e.currentTarget.style.gap = '8px')}
      >
        {cta} →
      </Link>
    </div>
  );
}

export function Home() {
  return (
    <div style={{ background: '#060608', minHeight: '100vh', fontFamily: "'Barlow Condensed', sans-serif", color: '#fff', position: 'relative' }}>

      {/* ── HERO ─────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '110px 32px 90px',
        textAlign: 'center',
      }}>
        {/* Fine grid */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
        {/* Radial glow */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(225,6,0,0.18) 0%, transparent 70%)',
        }} />
        {/* Bottom fade */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 120,
          background: 'linear-gradient(to bottom, transparent, #060608)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto' }}>
          {/* Season chip */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(225, 6, 0, 0.08)',
            border: '1px solid rgba(225, 6, 0, 0.25)',
            padding: '5px 14px',
            marginBottom: 36,
            fontFamily: "'Barlow Condensed', sans-serif",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#e10600', animation: 'pulse-red 2s ease-in-out infinite' }} />
            <span style={{ fontSize: 10, color: '#e10600', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase' }}>
              2026 Formula 1 World Championship
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(60px, 11vw, 108px)',
            fontWeight: 900,
            lineHeight: 0.92,
            letterSpacing: -3,
            margin: '0 0 28px',
            textTransform: 'uppercase',
            animation: 'slide-in-up 0.7s ease',
          }}>
            Race<br />
            <span style={{
              background: 'linear-gradient(135deg, #e10600 0%, #ff4444 50%, #e10600 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Intelligence</span>
          </h1>

          <p style={{
            fontSize: 17,
            color: '#55556a',
            maxWidth: 500,
            margin: '0 auto 52px',
            lineHeight: 1.7,
            fontFamily: "'Barlow', sans-serif",
            fontWeight: 400,
            animation: 'slide-in-up 0.9s ease',
          }}>
            Predictive analytics and historical insights for Formula 1. Built on real race data, powered by machine learning.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', animation: 'slide-in-up 1.1s ease' }}>
            <Link to="/predict" style={{
              background: '#e10600',
              color: '#fff',
              textDecoration: 'none',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: 'uppercase',
              padding: '14px 36px',
              clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
              transition: 'opacity 0.15s, transform 0.15s',
              display: 'inline-block',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.9'; (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)'; }}
            >
              Predict Winner →
            </Link>
            <Link to="/historical" style={{
              background: 'transparent',
              color: '#888899',
              textDecoration: 'none',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: 'uppercase',
              padding: '14px 36px',
              border: '1px solid #1e1e2a',
              transition: 'border-color 0.15s, color 0.15s',
              display: 'inline-block',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#2a2a38'; (e.currentTarget as HTMLAnchorElement).style.color = '#fff'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#1e1e2a'; (e.currentTarget as HTMLAnchorElement).style.color = '#888899'; }}
            >
              Historical Data
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────── */}
      <section style={{
        borderTop: '1px solid #1e1e2a',
        borderBottom: '1px solid #1e1e2a',
        background: '#08080c',
        padding: '0 32px',
      }}>
        <div style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
        }}>
          {STATS.map(({ value, label, sub }, i) => (
            <div key={label} style={{
              borderLeft: i > 0 ? '1px solid #1e1e2a' : 'none',
            }}>
              <StatCard value={value} label={label} sub={sub} />
            </div>
          ))}
        </div>
      </section>

      {/* ── TEAM COLOURS BAND ────────────────────────── */}
      <section style={{ overflow: 'hidden', height: 4 }}>
        <div style={{
          display: 'flex', height: '100%',
        }}>
          {Object.values(TEAM_COLORS).map((c, i) => (
            <div key={i} style={{ flex: 1, background: c }} />
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────── */}
      <section style={{ padding: '88px 32px', maxWidth: 1280, margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 4, color: '#e10600', textTransform: 'uppercase', marginBottom: 14 }}>Platform Features</div>
          <h2 style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 48,
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: -1,
            color: '#fff',
          }}>The Full Picture</h2>
          <div style={{ width: 48, height: 2, background: '#e10600', margin: '16px auto 0' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 2 }}>
          {FEATURES.map(feat => <FeatureCard key={feat.title} {...feat} />)}
        </div>
      </section>

      {/* ── DATA TRANSPARENCY BAND ───────────────────── */}
      <section style={{
        background: '#08080c',
        borderTop: '1px solid #1e1e2a',
        borderBottom: '1px solid #1e1e2a',
        padding: '36px 32px',
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          display: 'flex', alignItems: 'center', gap: 48, flexWrap: 'wrap',
        }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontSize: 9, color: '#e10600', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 10 }}>Data Source</div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', textTransform: 'uppercase' }}>FastF1 / Ergast API</div>
            <div style={{ fontSize: 13, color: '#444455', fontFamily: "'Barlow', sans-serif", marginTop: 6 }}>Official F1 telemetry feeds, live qualifying data, and historical archives dating back to 1950.</div>
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontSize: 9, color: '#3671C6', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 10 }}>ML Engine</div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', textTransform: 'uppercase' }}>XGBoost Classifier</div>
            <div style={{ fontSize: 13, color: '#444455', fontFamily: "'Barlow', sans-serif", marginTop: 6 }}>Trained on 3+ seasons of race data. 13 features including sector times, tyre life, and weather variables.</div>
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontSize: 9, color: '#27F4D2', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 10 }}>Output</div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', textTransform: 'uppercase' }}>Win Probabilities</div>
            <div style={{ fontSize: 13, color: '#444455', fontFamily: "'Barlow', sans-serif", marginTop: 6 }}>Calibrated probabilities for each driver in the field. Full podium forecast with visual confidence bars.</div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section style={{
        textAlign: 'center',
        padding: '96px 32px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(225,6,0,0.06), transparent)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 9, color: '#e10600', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 20 }}>Ready?</div>
          <h2 style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 56,
            fontWeight: 900,
            textTransform: 'uppercase',
            marginBottom: 18,
            letterSpacing: -1,
          }}>
            Predict the Next Race
          </h2>
          <p style={{ color: '#444455', fontSize: 15, marginBottom: 40, fontFamily: "'Barlow', sans-serif" }}>
            Select a circuit, load real qualifying data and let the model run.
          </p>
          <Link to="/predict" style={{
            background: '#e10600',
            color: '#fff',
            textDecoration: 'none',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: 'uppercase',
            padding: '16px 48px',
            clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
            display: 'inline-block',
            transition: 'opacity 0.15s',
          }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.85')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
          >
            Start Predicting →
          </Link>
        </div>
      </section>

      {/* Footer line */}
      <div style={{
        borderTop: '1px solid #1e1e2a',
        padding: '20px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: 11,
        color: '#252530',
        fontFamily: "'Barlow Condensed', sans-serif",
        letterSpacing: 2,
        textTransform: 'uppercase',
      }}>
        <span>PitWall Analytics</span>
        <span>ML Prediction — Not Official · {new Date().getFullYear()}</span>
      </div>
    </div>
  );
}