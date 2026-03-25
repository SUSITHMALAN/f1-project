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
};

const MEDALS = ['🥇', '🥈', '🥉'];

function PodiumBar({ driver, prob, rank }: { driver: string; prob: number; rank: number }) {
  const color = DRIVER_COLORS[driver] ?? '#e10600';
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 0',
      borderBottom: '1px solid #1a1a1a',
    }}>
      <span style={{ fontSize: 18, width: 28 }}>{MEDALS[rank] ?? `#${rank + 1}`}</span>
      <div style={{
        width: 36,
        height: 36,
        background: `${color}22`,
        border: `1px solid ${color}66`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11,
        fontWeight: 800,
        color,
        letterSpacing: 1,
        fontFamily: "'Barlow Condensed', sans-serif",
      }}>
        {driver}
      </div>

      {/* Probability bar */}
      <div style={{ flex: 1, position: 'relative' }}>
        <div style={{ height: 6, background: '#1a1a1a', borderRadius: 3 }}>
          <div style={{
            height: '100%',
            width: `${(prob * 100).toFixed(1)}%`,
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            borderRadius: 3,
            transition: 'width 0.6s ease',
          }} />
        </div>
      </div>

      <span style={{
        fontSize: 15,
        fontWeight: 700,
        color: '#fff',
        minWidth: 44,
        textAlign: 'right',
        fontFamily: "'Barlow Condensed', sans-serif",
      }}>
        {(prob * 100).toFixed(1)}%
      </span>
    </div>
  );
}

export default function PredictionCard({ predictedWinner, top3, circuit, season, modelVersion }: Props) {
  const winColor = DRIVER_COLORS[predictedWinner.driver] ?? '#e10600';

  return (
    <div style={{
      background: '#0d0d0d',
      border: '1px solid #1f1f1f',
      fontFamily: "'Barlow Condensed', sans-serif",
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        background: '#0a0a0a',
        borderBottom: '1px solid #1f1f1f',
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 11, color: '#e10600', fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 4 }}>
            Prediction — {season}
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
            {circuit}
          </div>
        </div>
        <div style={{
          fontSize: 10,
          color: '#444',
          letterSpacing: 2,
          textTransform: 'uppercase',
        }}>
          Model v{modelVersion ?? '1.0'}
        </div>
      </div>

      {/* Winner spotlight */}
      <div style={{
        padding: '32px 24px',
        background: `linear-gradient(135deg, ${winColor}11 0%, transparent 60%)`,
        borderBottom: '1px solid #1f1f1f',
        display: 'flex',
        alignItems: 'center',
        gap: 24,
      }}>
        <div style={{
          width: 80,
          height: 80,
          background: `${winColor}22`,
          border: `2px solid ${winColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20,
          fontWeight: 900,
          color: winColor,
          letterSpacing: 1,
          clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
        }}>
          {predictedWinner.driver}
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#555', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 6 }}>Predicted Winner</div>
          <div style={{ fontSize: 48, fontWeight: 900, color: '#fff', lineHeight: 1 }}>
            {(predictedWinner.win_prob * 100).toFixed(1)}
            <span style={{ fontSize: 20, color: '#555', fontWeight: 400 }}>%</span>
          </div>
          <div style={{ fontSize: 13, color: '#555', marginTop: 4 }}>Win probability</div>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 48, opacity: 0.15, lineHeight: 1 }}>🏆</div>
      </div>

      {/* Top 3 */}
      <div style={{ padding: '20px 24px' }}>
        <div style={{ fontSize: 11, color: '#555', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 16 }}>
          Full Podium Forecast
        </div>
        {top3.map((d, i) => (
          <PodiumBar key={d.driver} driver={d.driver} prob={d.win_prob} rank={i} />
        ))}
      </div>

      {/* Footer */}
      <div style={{
        padding: '12px 24px',
        borderTop: '1px solid #1a1a1a',
        background: '#0a0a0a',
        fontSize: 11,
        color: '#333',
        letterSpacing: 1,
        textTransform: 'uppercase',
        display: 'flex',
        justifyContent: 'space-between',
      }}>
        <span>ML prediction — not official</span>
        <span>{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
      </div>
    </div>
  );
}