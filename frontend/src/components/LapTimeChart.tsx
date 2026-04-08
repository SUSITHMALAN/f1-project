import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts';

interface LapData {
  lap: number;
  [driver: string]: number;
}

interface TooltipPayloadItem {
  dataKey: string;
  color?: string;
  value?: number;
}

interface TooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string | number;
}

interface Props {
  data: LapData[];
  drivers: string[];
  title?: string;
}

const DRIVER_COLORS: Record<string, string> = {
  VER: '#3671C6', NOR: '#FF8000', HAM: '#27F4D2', LEC: '#E8002D',
  SAI: '#E8002D', RUS: '#27F4D2', ALO: '#358C75', PIA: '#FF8000',
  GAS: '#0093CC', STR: '#358C75', PER: '#3671C6', OCO: '#0093CC',
  HUL: '#B6BABD', TSU: '#6692FF', BOT: '#52E252', ZHO: '#52E252',
  MAG: '#B6BABD', ALB: '#64C4FF', SAR: '#64C4FF', RIC: '#6692FF',
};

const DEFAULT_COLORS = ['#e10600', '#3671C6', '#27F4D2', '#FF8000', '#358C75', '#0093CC', '#FF8000', '#B6BABD'];

function getColor(driver: string, index: number) {
  return DRIVER_COLORS[driver] ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length];
}

function formatTime(seconds: number) {
  if (!seconds) return '—';
  const m = Math.floor(seconds / 60);
  const s = (seconds % 60).toFixed(3).padStart(6, '0');
  return `${m}:${s}`;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (!active || !payload?.length) return null;
  const sorted = [...payload].sort((a, b) => (a.value ?? 0) - (b.value ?? 0));
  return (
    <div style={{
      background: '#0d0d12',
      border: '1px solid #1e1e2a',
      borderTop: '2px solid #e10600',
      padding: '14px 18px',
      fontFamily: "'Barlow Condensed', sans-serif",
      minWidth: 180,
      boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
    }}>
      <div style={{ fontSize: 9, color: '#444455', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 12 }}>
        Lap {label}
      </div>
      {sorted.map((p) => (
        <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 7 }}>
          <span style={{ width: 3, height: 20, background: p.color, flexShrink: 0, borderRadius: 2 }} />
          <span style={{ fontSize: 12, fontWeight: 800, color: p.color, minWidth: 36, letterSpacing: 1 }}>{p.dataKey}</span>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            color: '#888899',
          }}>{formatTime(p.value ?? 0)}</span>
        </div>
      ))}
    </div>
  );
};

export function LapTimeChart({ data, drivers, title }: Props) {
  if (!data || data.length === 0) {
    return (
      <div style={{
        background: '#0d0d12',
        padding: 60,
        textAlign: 'center',
        color: '#252530',
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 12,
        letterSpacing: 3,
        textTransform: 'uppercase',
      }}>
        <div style={{ fontSize: 40, marginBottom: 16, opacity: 0.3 }}>📈</div>
        No lap data available for this session
      </div>
    );
  }

  // Find fastest lap across all drivers for reference line
  let fastestLap = Infinity;
  let fastestLapNum = 0;
  data.forEach(row => {
    drivers.forEach(d => {
      if (row[d] && row[d] < fastestLap) {
        fastestLap = row[d];
        fastestLapNum = row.lap;
      }
    });
  });

  return (
    <div style={{
      background: '#0d0d12',
      padding: '28px 28px 20px',
      fontFamily: "'Barlow Condensed', sans-serif",
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          {title && (
            <div style={{ fontSize: 16, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, color: '#fff', marginBottom: 4 }}>
              {title}
            </div>
          )}
          <div style={{ fontSize: 9, color: '#444455', letterSpacing: 3, textTransform: 'uppercase' }}>
            Lap Time Progression (m:ss.mmm)
          </div>
        </div>
        <div style={{
          fontSize: 9, color: '#252530', letterSpacing: 2,
          textTransform: 'uppercase', textAlign: 'right',
        }}>
          <div>{data.length} laps</div>
          <div>{drivers.length} drivers</div>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 24 }}>
        {drivers.map((d, i) => (
          <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{
              width: 22, height: 3,
              background: getColor(d, i),
              display: 'inline-block',
              borderRadius: 2,
            }} />
            <span style={{
              fontSize: 11, fontWeight: 800,
              color: getColor(d, i),
              letterSpacing: 1.5,
            }}>{d}</span>
          </div>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={340}>
        <LineChart data={data} margin={{ top: 8, right: 20, bottom: 8, left: 60 }}>
          <CartesianGrid strokeDasharray="2 4" stroke="#1e1e2a" vertical={false} />

          {fastestLapNum > 0 && (
            <ReferenceLine
              x={fastestLapNum}
              stroke="#e10600"
              strokeDasharray="4 4"
              strokeWidth={1}
              label={{ value: 'FL', position: 'insideTopRight', fill: '#e10600', fontSize: 9 }}
            />
          )}

          <XAxis
            dataKey="lap"
            tick={{ fill: '#444455', fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}
            axisLine={{ stroke: '#1e1e2a' }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatTime}
            tick={{ fill: '#444455', fontSize: 9, fontFamily: "'JetBrains Mono', monospace" }}
            axisLine={false}
            tickLine={false}
            width={64}
          />
          <Tooltip content={<CustomTooltip />} />

          {drivers.map((d, i) => (
            <Line
              key={d}
              type="monotone"
              dataKey={d}
              stroke={getColor(d, i)}
              strokeWidth={1.5}
              dot={false}
              activeDot={{ r: 4, fill: getColor(d, i), stroke: '#060608', strokeWidth: 2 }}
              connectNulls={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>

      {/* Fastest lap callout */}
      {fastestLap < Infinity && (
        <div style={{
          marginTop: 16,
          padding: '10px 16px',
          background: 'rgba(225, 6, 0, 0.06)',
          border: '1px solid rgba(225, 6, 0, 0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          fontSize: 11,
          color: '#444455',
        }}>
          <span style={{ color: '#e10600', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', fontSize: 9 }}>⚡ Fastest Lap</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#888899' }}>{formatTime(fastestLap)}</span>
          <span style={{ color: '#252530' }}>Lap {fastestLapNum}</span>
        </div>
      )}
    </div>
  );
}