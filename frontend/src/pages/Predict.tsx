import { useState } from 'react';
import CircuitSelector from '../components/CircuitSelector';
import PredictionCard from '../components/PredictionCard';
import { type Circuit } from '../types';
import { predictWinner, type PredictionResponse } from '../services/api';

const CURRENT_YEAR = 2026;
const SEASONS = [2026, 2025, 2024, 2023];

const DUMMY_CANDIDATES = [
  { driver: 'VER', grid_pos: 1.0, avg_laptime_sec: 90.5, best_laptime_sec: 89.2, laps_completed: 58.0 },
  { driver: 'NOR', grid_pos: 2.0, avg_laptime_sec: 91.1, best_laptime_sec: 89.8, laps_completed: 58.0 },
  { driver: 'LEC', grid_pos: 3.0, avg_laptime_sec: 91.5, best_laptime_sec: 90.1, laps_completed: 58.0 },
  { driver: 'HAM', grid_pos: 4.0, avg_laptime_sec: 92.0, best_laptime_sec: 90.5, laps_completed: 58.0 },
  { driver: 'RUS', grid_pos: 5.0, avg_laptime_sec: 92.3, best_laptime_sec: 90.8, laps_completed: 58.0 },
  { driver: 'SAI', grid_pos: 6.0, avg_laptime_sec: 92.7, best_laptime_sec: 91.2, laps_completed: 58.0 },
];

export default function Predict() {
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);
  const [selectedYear, setSelectedYear] = useState<number>(CURRENT_YEAR);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async () => {
    if (!selectedCircuit) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await predictWinner({
        year: selectedYear,
        gp: selectedCircuit.circuitRef,
        candidates: DUMMY_CANDIDATES,
      });
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Prediction failed — check backend connection or try a different circuit.');
    } finally {
      setLoading(false);
    }
  };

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
          ML Predictor
        </div>
        <h1 style={{ fontSize: 48, fontWeight: 900, textTransform: 'uppercase', letterSpacing: -1, margin: 0, lineHeight: 1 }}>
          Race Winner<br />
          <span style={{ color: '#e10600' }}>Predictor</span>
        </h1>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px', display: 'grid', gridTemplateColumns: '380px 1fr', gap: 40 }}>

        {/* Left — controls */}
        <div>
          <div style={{
            background: '#0d0d0d',
            border: '1px solid #1f1f1f',
            padding: 28,
          }}>
            <div style={{ fontSize: 11, color: '#555', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #1a1a1a' }}>
              Configure Prediction
            </div>

            {/* Season */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#888', marginBottom: 8 }}>
                Season
              </div>
              <select
                value={selectedYear}
                onChange={e => setSelectedYear(Number(e.target.value))}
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
                {SEASONS.map(y => (
                  <option key={y} value={y}>{y}{y === CURRENT_YEAR ? ' (Current)' : ''}</option>
                ))}
              </select>
            </div>

            {/* Circuit */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#888', marginBottom: 8 }}>
                Grand Prix
              </div>
              <CircuitSelector selected={selectedCircuit} onChange={setSelectedCircuit} />
            </div>

            {/* Candidates preview */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 11, color: '#555', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 12 }}>
                Candidates ({DUMMY_CANDIDATES.length})
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {DUMMY_CANDIDATES.map(c => (
                  <span key={c.driver} style={{
                    background: '#111',
                    border: '1px solid #2a2a2a',
                    color: '#888',
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '4px 10px',
                    letterSpacing: 1,
                  }}>{c.driver} P{c.grid_pos}</span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={handlePredict}
              disabled={!selectedCircuit || loading}
              style={{
                width: '100%',
                background: !selectedCircuit || loading ? '#1a1a1a' : '#e10600',
                color: !selectedCircuit || loading ? '#333' : '#fff',
                border: 'none',
                padding: '16px 24px',
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: 3,
                textTransform: 'uppercase',
                cursor: !selectedCircuit || loading ? 'not-allowed' : 'pointer',
                clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
                fontFamily: "'Barlow Condensed', sans-serif",
                transition: 'background 0.2s',
              }}
            >
              {loading ? (
                <span>Analysing...</span>
              ) : (
                'Run Prediction →'
              )}
            </button>

            {error && (
              <div style={{
                marginTop: 16,
                padding: '12px 16px',
                background: '#1a0808',
                border: '1px solid #3a1212',
                borderLeft: '3px solid #e10600',
                color: '#ff6666',
                fontSize: 13,
                lineHeight: 1.5,
              }}>
                {error}
              </div>
            )}
          </div>

          {/* Info box */}
          <div style={{
            marginTop: 12,
            padding: '16px 20px',
            background: 'transparent',
            border: '1px solid #1a1a1a',
            fontSize: 12,
            color: '#333',
            lineHeight: 1.7,
            letterSpacing: 0.5,
          }}>
            <div style={{ color: '#555', fontWeight: 700, marginBottom: 8, letterSpacing: 2, textTransform: 'uppercase', fontSize: 10 }}>
              About the model
            </div>
            Predictions are generated using grid position, average lap time, and historical circuit data. Dummy candidate data is used until real-time qualifying feeds are integrated.
          </div>
        </div>

        {/* Right — result */}
        <div>
          {!result && !loading && (
            <div style={{
              border: '1px dashed #1f1f1f',
              height: '100%',
              minHeight: 400,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#222',
              gap: 16,
            }}>
              <div style={{ fontSize: 64 }}>🏎</div>
              <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3 }}>
                Awaiting prediction
              </div>
              <div style={{ fontSize: 12, color: '#1a1a1a', letterSpacing: 2 }}>
                Select a circuit and run the model
              </div>
            </div>
          )}

          {loading && (
            <div style={{
              border: '1px solid #1f1f1f',
              background: '#0d0d0d',
              height: '100%',
              minHeight: 400,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
            }}>
              <div style={{
                width: 48, height: 48,
                border: '3px solid #1a1a1a',
                borderTop: '3px solid #e10600',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
              }} />
              <div style={{ fontSize: 13, color: '#444', letterSpacing: 3, textTransform: 'uppercase' }}>
                Running model...
              </div>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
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