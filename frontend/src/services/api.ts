import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  timeout: 15000,
});

export interface Circuit {
  circuitId: number;
  circuitRef: string;
  name: string;
  location: string;
  country: string;
}

export const getCircuits = async (): Promise<Circuit[]> => {
  const res = await api.get('/circuits');
  return res.data;
};

export interface PredictionCandidate {
  driver: string;
  grid_pos: number;
  avg_laptime_sec: number;
  best_laptime_sec: number;
  laps_completed: number;
  avg_s1: number;
  avg_s2: number;
  avg_s3: number;
  avg_speed_i1: number;
  avg_tyrelife: number;
  pit_count: number;
  track_temp: number;
  air_temp: number;
  rain_prob_pct: number;
}

export interface PredictedResult {
  driver: string;
  win_prob: number;
}

export interface PredictionResponse {
  predicted_winner: PredictedResult;
  top_3: PredictedResult[];
  model_version: string;
}

export interface Race {
  round: number;
  raceName: string;
  country: string;
  date: string;
  circuitRef: string;
}

export interface RaceResult {
  position?: number;
  number?: number;
  Driver?: {
    givenName?: string;
    familyName?: string;
    code?: string;
    permanentNumber?: number;
  };
  Constructor?: { name?: string };
  Time?: { time?: string };
  status?: string;
  points?: number;
}

export interface LapTime {
  lap: number;
  [driver: string]: number;
}

export interface LapTimesResponse {
  data: LapTime[];
  drivers: string[];
}

export const getRaces = async (season: number): Promise<Race[]> => {
  try {
    const res = await api.get(`/season/${season}/races`);
    return res.data;
  } catch {
    return [];
  }
};

export const getRaceResults = async (season: number, round: number): Promise<RaceResult[]> => {
  try {
    const res = await api.get(`/season/${season}/races/${round}/results`);
    return res.data;
  } catch {
    return [];
  }
};

export const getLapTimes = async (season: number, round: number): Promise<LapTimesResponse> => {
  try {
    const res = await api.get(`/season/${season}/races/${round}/laps`);
    return res.data;
  } catch {
    return { data: [], drivers: [] };
  }
};

export const predictWinner = async (payload: {
  year: number;
  gp: string;           // circuitRef
  candidates: PredictionCandidate[];
}): Promise<PredictionResponse> => {
  const res = await api.post('/predict', payload);
  return res.data;
};

export const getQualifyingCandidates = async (year: number, gp: string): Promise<PredictionCandidate[]> => {
  const res = await api.get('/qualifying-candidates', { params: { year, gp } });
  return res.data;
};

export default api;