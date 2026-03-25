import { useQuery } from '@tanstack/react-query';
import { useState, useRef, useEffect } from 'react';
import { getCircuits, type Circuit } from '../services/api';

interface Props {
  selected: Circuit | null;
  onChange: (circuit: Circuit) => void;
}

export default function CircuitSelector({ selected, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  const { data: circuits = [], isLoading } = useQuery({
    queryKey: ['circuits'],
    queryFn: getCircuits,
  });

  const filtered = query.trim()
    ? circuits.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.country?.toLowerCase().includes(query.toLowerCase()))
    : circuits;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const select = (c: Circuit) => {
    onChange(c);
    setOpen(false);
    setQuery('');
  };

  return (
    <div ref={ref} style={{ position: 'relative', fontFamily: "'Barlow Condensed', sans-serif" }}>
      {/* Trigger */}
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
          letterSpacing: 1,
          textTransform: selected ? 'none' : 'uppercase',
          cursor: 'pointer',
          position: 'relative',
          transition: 'border-color 0.15s',
        }}
      >
        {selected ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 11, color: '#e10600', letterSpacing: 2, textTransform: 'uppercase' }}>
              {selected.country}
            </span>
            <span style={{ color: '#fff' }}>{selected.name}</span>
          </span>
        ) : (
          'Select Circuit...'
        )}
        <span style={{
          position: 'absolute', right: 14, top: '50%', transform: `translateY(-50%) rotate(${open ? 180 : 0}deg)`,
          transition: 'transform 0.2s',
          color: '#e10600',
          fontSize: 12,
        }}>▼</span>
      </button>

      {/* Dropdown */}
      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 4px)',
          left: 0,
          right: 0,
          background: '#111',
          border: '1px solid #2a2a2a',
          borderTop: '2px solid #e10600',
          zIndex: 999,
          maxHeight: 320,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
        }}>
          {/* Search */}
          <div style={{ padding: '10px 12px', borderBottom: '1px solid #1f1f1f' }}>
            <input
              autoFocus
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search circuits or countries..."
              style={{
                width: '100%',
                background: '#0a0a0a',
                border: '1px solid #2a2a2a',
                color: '#fff',
                padding: '8px 12px',
                fontSize: 13,
                outline: 'none',
                fontFamily: "'Barlow', sans-serif",
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Options */}
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {isLoading ? (
              <div style={{ padding: '20px 16px', color: '#555', fontSize: 13, textAlign: 'center' }}>
                Loading circuits...
              </div>
            ) : filtered.length === 0 ? (
              <div style={{ padding: '20px 16px', color: '#555', fontSize: 13, textAlign: 'center' }}>
                No circuits found
              </div>
            ) : (
              filtered.map(circuit => {
                const isSelected = selected?.circuitId === circuit.circuitId;
                return (
                  <button
                    key={circuit.circuitId}
                    onClick={() => select(circuit)}
                    style={{
                      width: '100%',
                      background: isSelected ? '#1a0a0a' : 'transparent',
                      border: 'none',
                      borderLeft: isSelected ? '3px solid #e10600' : '3px solid transparent',
                      color: isSelected ? '#fff' : '#bbb',
                      padding: '10px 16px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      transition: 'background 0.1s',
                      fontFamily: "'Barlow Condensed', sans-serif",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#181818')}
                    onMouseLeave={e => (e.currentTarget.style.background = isSelected ? '#1a0a0a' : 'transparent')}
                  >
                    <span style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: 2,
                      color: '#e10600',
                      minWidth: 36,
                      textTransform: 'uppercase',
                    }}>
                      {circuit.country?.slice(0, 3).toUpperCase()}
                    </span>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{circuit.name}</span>
                    {isSelected && <span style={{ marginLeft: 'auto', color: '#e10600', fontSize: 12 }}>✓</span>}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}