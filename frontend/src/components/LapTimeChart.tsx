import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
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
};

const DEFAULT_COLORS = ['#e10600', '#3671C6', '#27F4D2', '#FF8000', '#358C75', '#0093CC'];

function getColor(driver: string, index: number) {
  return DRIVER_COLORS[driver] ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length];
}

function formatTime(seconds: number) {
  if (!seconds) return '-';
  const m = Math.floor(seconds / 60);
  const s = (seconds % 60).toFixed(3).padStart(6, '0');
  return `${m}:${s}`;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#111',
      border: '1px solid #2a2a2a',
      borderTop: '2px solid #e10600',
      padding: '12px 16px',
      fontFamily: "'Barlow Condensed', sans-serif",
    }}>
      <div style={{ fontSize: 11, color: '#555', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>
        Lap {label}
      </div>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: '#fff', minWidth: 36 }}>{p.dataKey}</span>
          <span style={{ fontSize: 13, color: '#aaa' }}>{formatTime(p.value ?? 0)}</span>
        </div>
      ))}
    </div>
  );
};

const CustomLegend = ({ drivers }: { drivers: string[] }) => (
  <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 20, fontFamily: "'Barlow Condensed', sans-serif" }}>
    {drivers.map((d, i) => (
      <span key={d} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#888', letterSpacing: 1 }}>
        <span style={{ width: 20, height: 3, background: getColor(d, i), display: 'inline-block' }} />
        {d}
      </span>
    ))}
  </div>
);

export function LapTimeChart({ data, drivers, title }: Props) {
  if (!data || data.length === 0) {
    return (
      <div style={{
        background: '#0d0d0d',
        border: '1px solid #1f1f1f',
        padding: 40,
        textAlign: 'center',
        color: '#333',
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 14,
        letterSpacing: 2,
        textTransform: 'uppercase',
      }}>
        No lap data available
      </div>
    );
  }

  return (
    <div style={{
      background: '#0d0d0d',
      border: '1px solid #1f1f1f',
      padding: '24px',
      fontFamily: "'Barlow Condensed', sans-serif",
    }}>
      {title && (
        <div style={{
          fontSize: 14,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: 2,
          color: '#fff',
          marginBottom: 4,
        }}>{title}</div>
      )}
      <div style={{ fontSize: 11, color: '#555', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>
        Lap time progression (sec)
      </div>

      <CustomLegend drivers={drivers} />

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 4, right: 16, bottom: 4, left: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
          <XAxis
            dataKey="lap"
            tick={{ fill: '#555', fontSize: 11, fontFamily: "'Barlow Condensed', sans-serif" }}
            axisLine={{ stroke: '#2a2a2a' }}
            tickLine={false}
            label={{ value: 'Lap', position: 'insideBottom', offset: -4, fill: '#444', fontSize: 11 }}
          />
          <YAxis
            tickFormatter={formatTime}
            tick={{ fill: '#555', fontSize: 10, fontFamily: "'Barlow Condensed', sans-serif" }}
            axisLine={false}
            tickLine={false}
            width={56}
          />
          <Tooltip content={<CustomTooltip />} />
          {drivers.map((d, i) => (
            <Line
              key={d}
              type="monotone"
              dataKey={d}
              stroke={getColor(d, i)}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: getColor(d, i) }}
              connectNulls={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}