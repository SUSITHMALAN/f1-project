interface Driver {
  driver: string;
  win_prob: number;
  grid_pos?: number;
}

interface Props {
  predictedWinner: Driver;
  top3: Driver[];
  circuit: string;
  season: number;
  modelVersion?: string;
}

const DRIVER_COLORS: Record<string, string> = {
  VER: '#3671C6', NOR: '#FF8000', HAM: '#27F4D2', LEC: '#E8002D',
  SAI: '#E8002D', RUS: '#27F4D2', ALO: '#358C75', PIA: '#FF8000',
  GAS: '#0093CC', STR: '#358C75', PER: '#3671C6', OCO: '#0093CC',
  HUL: '#B6BABD', TSU: '#6692FF', BOT: '#52E252', ZHO: '#52E252',
  MAG: '#B6BABD', ALB: '#64C4FF', SAR: '#64C4FF', RIC: '#6692FF',
};

const PODIUM_LABELS = ['1ST', '2ND', '3RD'];
const PODIUM_COLORS = ['#FFD700', '#C0C0C0', '#CD7F32'];

function PodiumBar({ driver, prob, rank }: { driver: string; prob: number; rank: number }) {
  const color = DRIVER_COLORS[driver] ?? '#e10600';
  const pct = (prob * 100).toFixed(1);
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '40px 52px 1fr 60px',
      alignItems: 'center',
      gap: 12,
      padding: '12px 0',
      borderBottom: '1px solid #1e1e2a',
      animation: 'slide-in-up 0.4s ease',
    }}>
      {/* Rank */}
      <span style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 10,
        fontWeight: 800,
        letterSpacing: 2,
        color: PODIUM_COLORS[rank] ?? '#444455',
      }}>{PODIUM_LABELS[rank] ?? `P${rank + 1}`}</span>

      {/* Driver chip */}
      <div style={{
        height: 32,
        background: `${color}18`,
        border: `1px solid ${color}50`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11,
        fontWeight: 800,
        color,
        letterSpacing: 1.5,
        fontFamily: "'Barlow Condensed', sans-serif",
        clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
      }}>
        {driver}
      </div>

      {/* Bar */}
      <div style={{ position: 'relative', height: 4, background: '#1e1e2a', borderRadius: 2 }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, height: '100%',
          width: `${pct}%`,
          background: `linear-gradient(90deg, ${color}, ${color}80)`,
          borderRadius: 2,
          transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        }} />
      </div>

      {/* Prob */}
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 13,
        fontWeight: 700,
        color: '#fff',
        textAlign: 'right',
      }}>{pct}%</span>
    </div>
  );
}

export default function PredictionCard({ predictedWinner, top3, circuit, season, modelVersion }: Props) {
  const winColor = DRIVER_COLORS[predictedWinner.driver] ?? '#e10600';
  const pct = (predictedWinner.win_prob * 100).toFixed(1);

  return (
    <div style={{
      background: '#0d0d12',
      border: '1px solid #1e1e2a',
      fontFamily: "'Barlow Condensed', sans-serif",
      overflow: 'hidden',
      animation: 'slide-in-up 0.5s ease',
    }}>
      {/* Accent top */}
      <div style={{ height: 2, background: `linear-gradient(90deg, ${winColor}, transparent)` }} />

      {/* Header */}
      <div style={{
        background: '#080810',
        borderBottom: '1px solid #1e1e2a',
        padding: '18px 28px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
      }}>
        <div>
          <div style={{ fontSize: 9, color: '#e10600', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 6 }}>
            ML Prediction · {season}
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, color: '#fff', lineHeight: 1 }}>
            {circuit}
          </div>
        </div>
        <div style={{
          textAlign: 'right',
          fontSize: 9,
          letterSpacing: 2,
          textTransform: 'uppercase',
        }}>
          <div style={{ color: '#444455' }}>Model</div>
          <div style={{ color: '#ff6644', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}>
            {modelVersion ?? 'VV1_2026'}
          </div>
          <div style={{ color: '#252530', marginTop: 2 }}>FALLBACK</div>
        </div>
      </div>

      {/* Winner Spotlight */}
      <div style={{
        padding: '36px 28px',
        background: `radial-gradient(ellipse 80% 80% at 20% 50%, ${winColor}12, transparent)`,
        borderBottom: '1px solid #1e1e2a',
        display: 'flex',
        alignItems: 'center',
        gap: 28,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Watermark */}
        <div style={{
          position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)',
          fontSize: 96, opacity: 0.04, lineHeight: 1, color: '#fff',
          fontWeight: 900, fontFamily: "'Barlow Condensed', sans-serif",
          textTransform: 'uppercase',
          userSelect: 'none',
        }}>P1</div>

        {/* Big driver chip */}
        <div style={{
          width: 88,
          height: 88,
          background: `${winColor}18`,
          border: `2px solid ${winColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          fontWeight: 900,
          color: winColor,
          letterSpacing: 1,
          clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
          flexShrink: 0,
          boxShadow: `0 0 30px ${winColor}30`,
        }}>
          {predictedWinner.driver}
        </div>

        <div>
          <div style={{ fontSize: 10, color: '#444455', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>Predicted Winner</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 56,
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1,
            }}>{pct}</span>
            <span style={{ fontSize: 20, color: '#444455', fontWeight: 400 }}>%</span>
          </div>
          <div style={{ fontSize: 12, color: '#444455', marginTop: 6, letterSpacing: 1 }}>Win probability</div>
        </div>
      </div>

      {/* Podium breakdown */}
      <div style={{ padding: '24px 28px' }}>
        <div style={{ fontSize: 9, color: '#444455', letterSpacing: 4, textTransform: 'uppercase', marginBottom: 6 }}>
          Full Podium Forecast
        </div>
        {top3.map((d, i) => (
          <PodiumBar key={d.driver} driver={d.driver} prob={d.win_prob} rank={i} />
        ))}
      </div>

      {/* Footer */}
      <div style={{
        padding: '14px 28px',
        borderTop: '1px solid #1e1e2a',
        background: '#060608',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: 10,
        color: '#252530',
        letterSpacing: 2,
        textTransform: 'uppercase',
      }}>
        <span>ML Prediction — Not Official</span>
        <span>{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
      </div>
    </div>
  );
}