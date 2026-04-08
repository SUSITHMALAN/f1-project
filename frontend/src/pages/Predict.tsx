import { useState, useEffect } from 'react';
import CircuitSelector from '../components/CircuitSelector';
import PredictionCard from '../components/PredictionCard';
import { type Circuit } from '../types';
import { predictWinner, getQualifyingCandidates, type PredictionResponse, type PredictionCandidate } from '../services/api';

const CURRENT_YEAR = 2026;
const SEASONS = [2026, 2025, 2024, 2023, 2022];

const FEATURES = [
  { label: 'Grid Position', desc: 'Qualifying rank' },
  { label: 'Lap Times', desc: 'Avg & best sector' },
  { label: 'Tyre Life', desc: 'Compound strategy' },
  { label: 'Weather', desc: 'Temp & rain prob' },
];

export default function Predict() {
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);
  const [selectedYear, setSelectedYear] = useState<number>(CURRENT_YEAR);
  const [candidates, setCandidates] = useState<PredictionCandidate[]>([]);
  const [fetchingCandidates, setFetchingCandidates] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedCircuit) return;
    const fetchData = async () => {
      setFetchingCandidates(true);
      setError(null);
      setCandidates([]);
      try {
        const data = await getQualifyingCandidates(selectedYear, selectedCircuit.circuitRef);
        setCandidates(data);
        if (data.length === 0) setError(`No qualifying data for ${selectedCircuit.name} in ${selectedYear}. Try a different season.`);
      } catch {
        setError('Failed to fetch qualifying data. The session may not have occurred yet.');
      } finally {
        setFetchingCandidates(false);
      }
    };
    fetchData();
  }, [selectedCircuit, selectedYear]);

  const handlePredict = async () => {
    if (!selectedCircuit || candidates.length === 0) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await predictWinner({ year: selectedYear, gp: selectedCircuit.circuitRef, candidates });
      setResult(data);
    } catch {
      setError('Prediction failed — check backend connection or model status.');
    } finally {
      setLoading(false);
    }
  };

  const isDisabled = !selectedCircuit || loading || candidates.length === 0 || fetchingCandidates;

  return (
    <div style={{ background: '#060608', minHeight: '100vh', color: '#fff', fontFamily: "'Barlow Condensed', sans-serif" }}>

      {/* ── PAGE HEADER ── */}
      <div style={{
        borderBottom: '1px solid #1e1e2a',
        background: 'linear-gradient(180deg, #0a0a12 0%, #060608 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.016) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.016) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '44px 32px 36px', position: 'relative' }}>
          <div style={{ fontSize: 9, color: '#e10600', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 10 }}>
            ML Predictor · FastF1 Data
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 900, textTransform: 'uppercase', letterSpacing: -1, margin: 0, lineHeight: 1, color: '#fff' }}>
            Race Winner<br />
            <span style={{ color: '#e10600' }}>Predictor</span>
          </h1>
          <div style={{ marginTop: 16, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {FEATURES.map(f => (
              <div key={f.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 4, height: 4, background: '#e10600', borderRadius: '50%' }} />
                <span style={{ fontSize: 11, color: '#444455', letterSpacing: 1 }}>
                  <span style={{ color: '#888899', fontWeight: 700 }}>{f.label}</span> · {f.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 32px', display: 'grid', gridTemplateColumns: '380px 1fr', gap: 32 }}>

        {/* ── LEFT: CONTROLS ── */}
        <div>
          {/* Config card */}
          <div style={{ background: '#0d0d12', border: '1px solid #1e1e2a', overflow: 'hidden' }}>
            <div style={{ height: 2, background: 'linear-gradient(90deg, #e10600, transparent)' }} />

            <div style={{ padding: '24px 24px 0', borderBottom: '1px solid #1e1e2a', paddingBottom: 16 }}>
              <div style={{ fontSize: 9, color: '#444455', letterSpacing: 4, textTransform: 'uppercase' }}>Configure Prediction</div>
            </div>

            <div style={{ padding: 24 }}>
              {/* Season */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#55556a', marginBottom: 8 }}>Season</div>
                <select
                  value={selectedYear}
                  onChange={e => setSelectedYear(Number(e.target.value))}
                  style={{
                    width: '100%',
                    background: '#13131a',
                    border: '1px solid #1e1e2a',
                    borderLeft: '3px solid #e10600',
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
                  {SEASONS.map(y => (
                    <option key={y} value={y}>{y}{y === CURRENT_YEAR ? ' — Current' : ''}</option>
                  ))}
                </select>
              </div>

              {/* Grand Prix */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#55556a', marginBottom: 8 }}>Grand Prix</div>
                <CircuitSelector selected={selectedCircuit} onChange={setSelectedCircuit} />
              </div>

              {/* Candidates display */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#55556a' }}>
                    Drivers
                  </div>
                  <div style={{ fontSize: 10, color: fetchingCandidates ? '#e10600' : '#444455' }}>
                    {fetchingCandidates ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#e10600', animation: 'pulse-red 0.8s ease-in-out infinite' }} />
                        Fetching...
                      </span>
                    ) : `${candidates.length} loaded`}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, minHeight: 32 }}>
                  {fetchingCandidates ? (
                    Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className="skeleton" style={{ width: 52, height: 26 }} />
                    ))
                  ) : candidates.length > 0 ? (
                    candidates.map(c => {
                      const col = (['VER', 'PER'].includes(c.driver) ? '#3671C6'
                        : ['LEC', 'SAI', 'BEA', 'HAM'].includes(c.driver) ? '#E8002D'
                          : ['NOR', 'PIA', 'ANT'].includes(c.driver) ? '#FF8000'
                            : ['RUS', 'LAW'].includes(c.driver) ? '#27F4D2'
                              : '#55556a');
                      return (
                        <div key={c.driver} style={{
                          padding: '4px 10px',
                          background: `${col}15`,
                          border: `1px solid ${col}40`,
                          fontSize: 10,
                          fontWeight: 800,
                          color: col,
                          letterSpacing: 1.5,
                          fontFamily: "'Barlow Condensed', sans-serif",
                        }}>
                          {c.driver}
                        </div>
                      );
                    })
                  ) : !selectedCircuit ? (
                    <div style={{ fontSize: 11, color: '#252530', fontStyle: 'italic' }}>Select a circuit above</div>
                  ) : (
                    <div style={{ fontSize: 11, color: '#444455' }}>No data available for this session</div>
                  )}
                </div>
              </div>

              {/* Run button */}
              <button
                onClick={handlePredict}
                disabled={isDisabled}
                style={{
                  width: '100%',
                  background: isDisabled ? '#13131a' : 'linear-gradient(135deg, #e10600, #cc0500)',
                  color: isDisabled ? '#252530' : '#fff',
                  border: isDisabled ? '1px solid #1e1e2a' : '1px solid transparent',
                  padding: '15px 24px',
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: 3,
                  textTransform: 'uppercase',
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                  clipPath: isDisabled ? 'none' : 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  transition: 'all 0.2s',
                  boxShadow: isDisabled ? 'none' : '0 4px 24px rgba(225, 6, 0, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
                onMouseEnter={e => { if (!isDisabled) (e.currentTarget.style.boxShadow = '0 6px 32px rgba(225, 6, 0, 0.45)'); }}
                onMouseLeave={e => { if (!isDisabled) (e.currentTarget.style.boxShadow = '0 4px 24px rgba(225, 6, 0, 0.3)'); }}
              >
                {loading ? (
                  <>
                    <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid #fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                    Analysing...
                  </>
                ) : fetchingCandidates ? (
                  <>
                    <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.1)', borderTop: '2px solid #555', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                    Fetching Data...
                  </>
                ) : 'Run Prediction →'}
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div style={{
              marginTop: 12,
              padding: '14px 18px',
              background: 'rgba(225, 6, 0, 0.06)',
              border: '1px solid rgba(225, 6, 0, 0.2)',
              borderLeft: '3px solid #e10600',
              color: '#ff8877',
              fontSize: 12,
              lineHeight: 1.6,
              fontFamily: "'Barlow', sans-serif",
              animation: 'slide-in-up 0.3s ease',
            }}>
              {error}
            </div>
          )}

          {/* About card */}
          <div style={{
            marginTop: 12,
            background: '#0d0d12',
            border: '1px solid #1e1e2a',
            padding: '18px 20px',
          }}>
            <div style={{ fontSize: 9, color: '#252530', fontWeight: 700, marginBottom: 10, letterSpacing: 3, textTransform: 'uppercase' }}>
              About the Model
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                ['Engine', 'XGBoost Classifier'],
                ['Features', '13 telemetry inputs'],
                ['Training', '2022–2025 seasons'],
                ['Data', 'FastF1 qualifying API'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 10, color: '#444455', letterSpacing: 1, textTransform: 'uppercase' }}>{k}</span>
                  <span style={{ fontSize: 11, color: '#55556a', fontFamily: "'JetBrains Mono', monospace" }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT: RESULT ── */}
        <div style={{ minHeight: 500 }}>
          {!result && !loading && (
            <div style={{
              border: '1px dashed #1e1e2a',
              minHeight: 500,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1e1e2a',
              gap: 16,
              background: 'radial-gradient(ellipse 60% 50% at 50% 50%, #0d0d1200, #08080c)',
            }}>
              <div style={{ fontSize: 64, opacity: 0.4 }}>🏎</div>
              <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 4, color: '#252530' }}>
                Awaiting Prediction
              </div>
              <div style={{ fontSize: 11, color: '#1e1e2a', letterSpacing: 2 }}>
                Select a circuit and run the model
              </div>
            </div>
          )}

          {loading && (
            <div style={{
              border: '1px solid #1e1e2a',
              background: '#0d0d12',
              minHeight: 500,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
            }}>
              <div style={{
                width: 56, height: 56,
                border: '3px solid #1e1e2a',
                borderTop: '3px solid #e10600',
                borderRadius: '50%',
                animation: 'spin 0.7s linear infinite',
              }} />
              <div>
                <div style={{ fontSize: 12, color: '#444455', letterSpacing: 4, textTransform: 'uppercase', textAlign: 'center' }}>
                  Running XGBoost Model
                </div>
                <div style={{ fontSize: 10, color: '#252530', letterSpacing: 2, textAlign: 'center', marginTop: 8 }}>
                  Processing {candidates.length} drivers...
                </div>
              </div>
            </div>
          )}

          {result && selectedCircuit && !loading && (
            <PredictionCard
              predictedWinner={result.predicted_winner}
              top3={result.top_3}
              circuit={selectedCircuit.name}
              season={selectedYear}
              modelVersion={result.model_version}
            />
          )}
        </div>
      </div>
    </div>
  );
}