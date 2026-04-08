import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { RaceSelector } from '../components/RaceSelector';
import { LapTimeChart } from '../components/LapTimeChart';
import { getRaceResults, getLapTimes, type Race, type RaceResult, type LapTimesResponse } from '../services/api';

const SEASONS = [2026, 2025, 2024, 2023, 2022, 2021, 2020];

const DRIVER_COLORS: Record<string, string> = {
  VER: '#3671C6', NOR: '#FF8000', HAM: '#27F4D2', LEC: '#E8002D',
  SAI: '#E8002D', RUS: '#27F4D2', ALO: '#358C75', PIA: '#FF8000',
  GAS: '#0093CC', STR: '#358C75', PER: '#3671C6', OCO: '#0093CC',
  HUL: '#B6BABD', TSU: '#6692FF', BOT: '#52E252', ZHO: '#52E252',
  MAG: '#B6BABD', ALB: '#64C4FF', SAR: '#64C4FF', RIC: '#6692FF',
};

const PODIUM_COLORS = ['#FFD700', '#C0C0C0', '#CD7F32'];

function PositionBadge({ pos }: { pos: string | number }) {
  const n = Number(pos);
  if (n <= 3) {
    return (
      <div style={{
        width: 28, height: 28,
        background: PODIUM_COLORS[n - 1],
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 900, fontSize: 12, color: '#000',
        fontFamily: "'Barlow Condensed', sans-serif",
        flexShrink: 0,
      }}>{n}</div>
    );
  }
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 12,
      color: '#444455',
      fontWeight: 700,
      width: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    }}>{pos}</span>
  );
}

function LoadingRow() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '40px 40px 1fr 1fr 88px 80px',
      padding: '14px 20px',
      gap: 12,
      alignItems: 'center',
      borderBottom: '1px solid #0e0e16',
    }}>
      {[28, 28, '80%', '60%', 60, 40].map((w, i) => (
        <div key={i} className="skeleton" style={{ width: typeof w === 'number' ? w : w, height: 14, borderRadius: 2 }} />
      ))}
    </div>
  );
}

export function Historical() {
  const [season, setSeason] = useState(2025);
  const [selectedRace, setSelectedRace] = useState<Race | null>(null);
  const [activeTab, setActiveTab] = useState<'results' | 'laps'>('results');

  const { data: results = [], isLoading: loadingResults } = useQuery({
    queryKey: ['race-results', selectedRace?.round, season],
    queryFn: () => selectedRace ? getRaceResults(season, selectedRace.round) : Promise.resolve([]),
    enabled: !!selectedRace,
  });

  const { data: lapData, isLoading: loadingLaps } = useQuery<LapTimesResponse | null>({
    queryKey: ['lap-times', selectedRace?.round, season],
    queryFn: () => selectedRace ? getLapTimes(season, selectedRace.round) : Promise.resolve(null),
    enabled: !!selectedRace && activeTab === 'laps',
  });

  return (
    <div style={{ background: '#060608', minHeight: '100vh', color: '#fff', fontFamily: "'Barlow Condensed', sans-serif" }}>

      {/* ── PAGE HEADER ── */}
      <div style={{
        borderBottom: '1px solid #1e1e2a',
        background: 'linear-gradient(180deg, #0a0a12 0%, #060608 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.016) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.016) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '44px 32px 36px', position: 'relative' }}>
          <div style={{ fontSize: 9, color: '#3671C6', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 10 }}>
            Race Archive · Ergast API
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 900, textTransform: 'uppercase', letterSpacing: -1, margin: 0, lineHeight: 1 }}>
            Historical<br />
            <span style={{ color: '#3671C6' }}>Race Data</span>
          </h1>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '36px 32px' }}>

        {/* ── FILTER BAR ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '180px 1fr',
          gap: 12,
          marginBottom: 36,
        }}>
          {/* Season */}
          <div>
            <div style={{ fontSize: 10, color: '#55556a', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8, fontWeight: 700 }}>Season</div>
            <select
              value={season}
              onChange={e => { setSeason(Number(e.target.value)); setSelectedRace(null); }}
              style={{
                width: '100%',
                background: '#0d0d12',
                border: '1px solid #1e1e2a',
                borderLeft: '3px solid #3671C6',
                color: '#fff',
                padding: '12px 16px',
                fontSize: 15,
                fontWeight: 700,
                fontFamily: "'Barlow Condensed', sans-serif",
                cursor: 'pointer',
                outline: 'none',
                letterSpacing: 1,
                appearance: 'none',
              }}
            >
              {SEASONS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          {/* Race */}
          <div>
            <div style={{ fontSize: 10, color: '#55556a', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8, fontWeight: 700 }}>Grand Prix</div>
            <RaceSelector season={season} selected={selectedRace} onChange={setSelectedRace} />
          </div>
        </div>

        {/* ── EMPTY STATE ── */}
        {!selectedRace && (
          <div style={{
            border: '1px dashed #1e1e2a',
            padding: 100,
            textAlign: 'center',
            color: '#252530',
            background: 'radial-gradient(ellipse 60% 50% at 50% 50%, #0a0a1200, #08080c)',
          }}>
            <div style={{ fontSize: 56, marginBottom: 20, opacity: 0.4 }}>🏁</div>
            <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 4, marginBottom: 10 }}>
              Select a Race to View Data
            </div>
            <div style={{ fontSize: 11, color: '#1e1e2a', letterSpacing: 2 }}>
              Choose a season and Grand Prix from the filters above
            </div>
          </div>
        )}

        {selectedRace && (
          <>
            {/* Race info bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 20px',
              background: '#0d0d12',
              border: '1px solid #1e1e2a',
              borderBottom: 'none',
              marginBottom: 0,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  padding: '2px 10px',
                  background: 'rgba(54, 113, 198, 0.1)',
                  border: '1px solid rgba(54, 113, 198, 0.3)',
                  fontSize: 9, color: '#3671C6', fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase',
                }}>
                  Round {selectedRace.round}
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    {selectedRace.raceName}
                  </div>
                  <div style={{ fontSize: 11, color: '#444455', letterSpacing: 1 }}>
                    {selectedRace.country} · {selectedRace.date} · Season {season}
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 10, color: '#252530', letterSpacing: 2, textTransform: 'uppercase' }}>
                {results.length > 0 ? `${results.length} classified` : 'Loading...'}
              </div>
            </div>

            {/* ── TAB BAR ── */}
            <div style={{
              display: 'flex',
              borderBottom: '1px solid #1e1e2a',
              background: '#0d0d12',
              borderLeft: '1px solid #1e1e2a',
              borderRight: '1px solid #1e1e2a',
            }}>
              {(['results', 'laps'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    borderBottom: activeTab === tab ? '2px solid #e10600' : '2px solid transparent',
                    borderTop: '2px solid transparent',
                    color: activeTab === tab ? '#fff' : '#444455',
                    padding: '13px 28px',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 3,
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    transition: 'color 0.15s',
                  }}
                  onMouseEnter={e => { if (activeTab !== tab) (e.currentTarget.style.color = '#888899'); }}
                  onMouseLeave={e => { if (activeTab !== tab) (e.currentTarget.style.color = '#444455'); }}
                >
                  {tab === 'results' ? '📊  Race Results' : '📈  Lap Times'}
                </button>
              ))}
            </div>

            {/* ── RESULTS TAB ── */}
            {activeTab === 'results' && (
              <div style={{ border: '1px solid #1e1e2a', borderTop: 'none', background: '#0d0d12' }}>
                {/* Table header */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '40px 40px 1fr 1fr 88px 80px',
                  padding: '10px 20px',
                  gap: 12,
                  background: '#080810',
                  borderBottom: '1px solid #1e1e2a',
                  fontSize: 9,
                  color: '#252530',
                  letterSpacing: 3,
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}>
                  <span>Pos</span>
                  <span>No.</span>
                  <span>Driver</span>
                  <span>Constructor</span>
                  <span>Time / Status</span>
                  <span style={{ textAlign: 'right' }}>Pts</span>
                </div>

                {loadingResults ? (
                  Array.from({ length: 10 }).map((_, i) => <LoadingRow key={i} />)
                ) : (
                  results.map((r: RaceResult, i: number) => {
                    const code = r.Driver?.code ?? r.Driver?.familyName?.slice(0, 3).toUpperCase() ?? '???';
                    const driverColor = DRIVER_COLORS[code] ?? '#55556a';
                    const isTop3 = i < 3;
                    return (
                      <div
                        key={i}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '40px 40px 1fr 1fr 88px 80px',
                          padding: '13px 20px',
                          gap: 12,
                          borderBottom: '1px solid #0e0e16',
                          alignItems: 'center',
                          borderLeft: isTop3 ? `3px solid ${PODIUM_COLORS[i]}` : '3px solid transparent',
                          background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.008)',
                          transition: 'background 0.1s',
                          animation: 'fade-in 0.3s ease',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = '#13131a')}
                        onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.008)')}
                      >
                        <PositionBadge pos={r.position ?? '-'} />

                        <span style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 13,
                          fontWeight: 700,
                          color: driverColor,
                        }}>
                          {r.number ?? r.Driver?.permanentNumber ?? '—'}
                        </span>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', letterSpacing: 0.3 }}>
                            {r.Driver?.givenName} {r.Driver?.familyName}
                          </div>
                          <div style={{
                            fontSize: 9, color: driverColor, letterSpacing: 2.5,
                            textTransform: 'uppercase', fontWeight: 700,
                            fontFamily: "'Barlow Condensed', sans-serif",
                          }}>{code}</div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 3, height: 16, background: driverColor, opacity: 0.5, flexShrink: 0 }} />
                          <span style={{ fontSize: 13, color: '#55556a' }}>{r.Constructor?.name ?? '—'}</span>
                        </div>

                        <span style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 11,
                          color: r.Time?.time ? '#888899' : '#444455',
                          fontWeight: 500,
                        }}>
                          {r.Time?.time ?? r.status ?? '—'}
                        </span>

                        <div style={{ textAlign: 'right' }}>
                          {(r.points ?? 0) > 0 ? (
                            <span style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: 13,
                              fontWeight: 700,
                              color: '#e10600',
                              background: 'rgba(225, 6, 0, 0.08)',
                              padding: '2px 8px',
                              border: '1px solid rgba(225, 6, 0, 0.2)',
                            }}>
                              +{r.points}
                            </span>
                          ) : (
                            <span style={{ color: '#252530', fontSize: 12 }}>—</span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* ── LAPS TAB ── */}
            {activeTab === 'laps' && (
              loadingLaps ? (
                <div style={{
                  border: '1px solid #1e1e2a', borderTop: 'none',
                  background: '#0d0d12', padding: 60,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
                }}>
                  <div style={{
                    width: 40, height: 40,
                    border: '3px solid #1e1e2a',
                    borderTop: '3px solid #3671C6',
                    borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite',
                  }} />
                  <div style={{ fontSize: 11, color: '#444455', letterSpacing: 4, textTransform: 'uppercase' }}>
                    Loading Lap Data...
                  </div>
                </div>
              ) : (
                <div style={{ border: '1px solid #1e1e2a', borderTop: 'none' }}>
                  <LapTimeChart
                    data={lapData?.data ?? []}
                    drivers={lapData?.drivers ?? []}
                    title={selectedRace.raceName}
                  />
                </div>
              )
            )}
          </>
        )}
      </div>
    </div>
  );
}