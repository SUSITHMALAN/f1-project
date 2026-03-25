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
};

function positionBadge(pos: string | number) {
  const n = Number(pos);
  const colors = ['#FFD700', '#C0C0C0', '#CD7F32'];
  if (n <= 3) {
    return (
      <span style={{
        background: colors[n - 1],
        color: '#000',
        fontWeight: 900,
        fontSize: 12,
        width: 24, height: 24,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>{n}</span>
    );
  }
  return <span style={{ color: '#555', fontWeight: 600 }}>{pos}</span>;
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
    <div style={{
      background: '#080808',
      minHeight: '100vh',
      color: '#fff',
      fontFamily: "'Barlow Condensed', sans-serif",
    }}>
      {/* Page header */}
      <div style={{
        borderBottom: '1px solid #1a1a1a',
        padding: '40px 24px 32px',
        maxWidth: 1200,
        margin: '0 auto',
      }}>
        <div style={{ fontSize: 11, color: '#e10600', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 8 }}>
          Race Archive
        </div>
        <h1 style={{ fontSize: 48, fontWeight: 900, textTransform: 'uppercase', letterSpacing: -1, margin: 0, lineHeight: 1 }}>
          Historical Data
        </h1>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
        {/* Filters */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '160px 1fr',
          gap: 12,
          marginBottom: 32,
        }}>
          {/* Season select */}
          <div>
            <div style={{ fontSize: 11, color: '#555', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>Season</div>
            <select
              value={season}
              onChange={e => { setSeason(Number(e.target.value)); setSelectedRace(null); }}
              style={{
                width: '100%',
                background: '#111',
                border: '1px solid #2a2a2a',
                borderLeft: '3px solid #e10600',
                color: '#fff',
                padding: '12px 16px',
                fontSize: 14,
                fontWeight: 600,
                fontFamily: "'Barlow Condensed', sans-serif",
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {SEASONS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          {/* Race select */}
          <div>
            <div style={{ fontSize: 11, color: '#555', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>Grand Prix</div>
            <RaceSelector season={season} selected={selectedRace} onChange={setSelectedRace} />
          </div>
        </div>

        {/* Empty state */}
        {!selectedRace && (
          <div style={{
            border: '1px dashed #1f1f1f',
            padding: 80,
            textAlign: 'center',
            color: '#2a2a2a',
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🏁</div>
            <div style={{ fontSize: 16, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3 }}>
              Select a race to view data
            </div>
          </div>
        )}

        {selectedRace && (
          <>
            {/* Tab bar */}
            <div style={{
              display: 'flex',
              borderBottom: '1px solid #1f1f1f',
              marginBottom: 24,
              gap: 0,
            }}>
              {(['results', 'laps'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    borderBottom: activeTab === tab ? '2px solid #e10600' : '2px solid transparent',
                    color: activeTab === tab ? '#fff' : '#444',
                    padding: '12px 24px',
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 3,
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    transition: 'color 0.15s',
                  }}
                >
                  {tab === 'results' ? 'Race Results' : 'Lap Times'}
                </button>
              ))}
            </div>

            {/* Results tab */}
            {activeTab === 'results' && (
              <div>
                {loadingResults ? (
                  <div style={{ textAlign: 'center', padding: 60, color: '#333', letterSpacing: 3, textTransform: 'uppercase', fontSize: 12 }}>
                    Loading results...
                  </div>
                ) : (
                  <div style={{ border: '1px solid #1a1a1a' }}>
                    {/* Table header */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '48px 48px 1fr 1fr 80px 80px',
                      padding: '10px 16px',
                      background: '#0a0a0a',
                      borderBottom: '1px solid #1f1f1f',
                      fontSize: 10,
                      color: '#444',
                      letterSpacing: 3,
                      textTransform: 'uppercase',
                    }}>
                      <span>Pos</span>
                      <span>No</span>
                      <span>Driver</span>
                      <span>Constructor</span>
                      <span>Time</span>
                      <span style={{ textAlign: 'right' }}>Points</span>
                    </div>

                    {results.map((r: RaceResult, i: number) => {
                      const driverCode = r.Driver?.code ?? r.Driver?.familyName?.slice(0, 3).toUpperCase() ?? '---';
                      const color = DRIVER_COLORS[driverCode] ?? '#555';
                      return (
                        <div
                          key={i}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '48px 48px 1fr 1fr 80px 80px',
                            padding: '12px 16px',
                            borderBottom: '1px solid #111',
                            alignItems: 'center',
                            borderLeft: i < 3 ? `3px solid ${['#FFD700','#C0C0C0','#CD7F32'][i]}` : '3px solid transparent',
                            background: i % 2 === 0 ? 'transparent' : '#0a0a0a',
                          }}
                        >
                          <span>{positionBadge(r.position ?? '-')}</span>
                          <span style={{ fontSize: 13, fontWeight: 700, color: color }}>
                            {r.number ?? r.Driver?.permanentNumber}
                          </span>
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>
                              {r.Driver?.givenName} {r.Driver?.familyName}
                            </div>
                            <div style={{ fontSize: 11, color: '#444', letterSpacing: 2, textTransform: 'uppercase' }}>{driverCode}</div>
                          </div>
                          <span style={{ fontSize: 13, color: '#666' }}>
                            {r.Constructor?.name}
                          </span>
                          <span style={{ fontSize: 12, color: '#777', fontWeight: 600 }}>
                            {r.Time?.time ?? r.status}
                          </span>
                          <span style={{ fontSize: 14, fontWeight: 800, color: '#e10600', textAlign: 'right' }}>
                            {(r.points ?? 0) > 0 ? `+${r.points}` : '—'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Lap times tab */}
            {activeTab === 'laps' && (
              loadingLaps ? (
                <div style={{ textAlign: 'center', padding: 60, color: '#333', letterSpacing: 3, textTransform: 'uppercase', fontSize: 12 }}>
                  Loading lap data...
                </div>
              ) : (
                <LapTimeChart
                  data={lapData?.data ?? []}
                  drivers={lapData?.drivers ?? []}
                  title={selectedRace.raceName}
                />
              )
            )}
          </>
        )}
      </div>
    </div>
  );
}