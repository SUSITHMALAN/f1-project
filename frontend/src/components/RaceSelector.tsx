import { useQuery } from '@tanstack/react-query';
import { useState, useRef, useEffect } from 'react';
import { getRaces, type Race } from '../services/api';

interface Props {
  season: number;
  selected: Race | null;
  onChange: (race: Race) => void;
}

const FLAG_EMOJIS: Record<string, string> = {
  Australia: '🇦🇺', Bahrain: '🇧🇭', China: '🇨🇳', Azerbaijan: '🇦🇿',
  Miami: '🇺🇸', Monaco: '🇲🇨', Canada: '🇨🇦', Spain: '🇪🇸',
  Austria: '🇦🇹', UK: '🇬🇧', Hungary: '🇭🇺', Belgium: '🇧🇪',
  Netherlands: '🇳🇱', Italy: '🇮🇹', Singapore: '🇸🇬', Japan: '🇯🇵',
  Qatar: '🇶🇦', USA: '🇺🇸', Mexico: '🇲🇽', Brazil: '🇧🇷',
  'Las Vegas': '🇺🇸', 'Abu Dhabi': '🇦🇪',
};

export function RaceSelector({ season, selected, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const { data: races = [], isLoading } = useQuery({
    queryKey: ['races', season],
    queryFn: () => getRaces(season),
  });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const select = (r: Race) => {
    onChange(r);
    setOpen(false);
  };

  return (
    <div ref={ref} style={{ position: 'relative', fontFamily: "'Barlow Condensed', sans-serif" }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          background: '#111',
          border: '1px solid #2a2a2a',
          borderLeft: '3px solid #e10600',
          color: selected ? '#fff' : '#555',
          padding: '12px 40px 12px 16px',
          textAlign: 'left',
          fontSize: 14,
          fontWeight: 600,
          cursor: 'pointer',
          position: 'relative',
        }}
      >
        {selected ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span>{FLAG_EMOJIS[selected.country] ?? '🏁'}</span>
            <span style={{ color: '#fff' }}>{selected.raceName}</span>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: '#555' }}>Round {selected.round}</span>
          </span>
        ) : (
          'Select Grand Prix...'
        )}
        <span style={{
          position: 'absolute', right: 14, top: '50%',
          transform: `translateY(-50%) rotate(${open ? 180 : 0}deg)`,
          transition: 'transform 0.2s', color: '#e10600', fontSize: 12,
        }}>▼</span>
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
          background: '#111', border: '1px solid #2a2a2a',
          borderTop: '2px solid #e10600', zIndex: 999,
          maxHeight: 340, overflowY: 'auto',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
        }}>
          {isLoading ? (
            <div style={{ padding: 20, color: '#555', fontSize: 13, textAlign: 'center' }}>Loading races...</div>
          ) : races.map((race, i) => {
            const isSel = selected?.round === race.round;
            const isPast = new Date(race.date) < new Date();
            return (
              <button
                key={race.round}
                onClick={() => select(race)}
                style={{
                  width: '100%', background: isSel ? '#1a0a0a' : 'transparent',
                  border: 'none', borderLeft: isSel ? '3px solid #e10600' : '3px solid transparent',
                  color: isPast ? '#888' : '#ccc',
                  padding: '10px 16px', textAlign: 'left', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 12,
                  fontFamily: "'Barlow Condensed', sans-serif",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#181818')}
                onMouseLeave={e => (e.currentTarget.style.background = isSel ? '#1a0a0a' : 'transparent')}
              >
                <span style={{ fontSize: 11, color: '#e10600', fontWeight: 700, minWidth: 24 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{FLAG_EMOJIS[race.country] ?? '🏁'}</span>
                <span style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{race.raceName}</span>
                <span style={{ fontSize: 11, color: '#444' }}>
                  {isPast ? '✓' : new Date(race.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}