from pydantic import BaseModel
from typing import List, Dict, Optional

class Candidate(BaseModel):
    driver: str
    grid_pos: float
    avg_laptime_sec: float
    best_laptime_sec: float
    laps_completed: float
    avg_s1: float
    avg_s2: float
    avg_s3: float
    avg_speed_i1: float
    avg_tyrelife: float
    pit_count: float
    track_temp: float
    air_temp: float
    rain_prob_pct: float

class PredictionRequest(BaseModel):
    year: int
    gp: str
    candidates: List[Candidate]   # send top 10 drivers with features

class PredictionResponse(BaseModel):
    predicted_winner: Dict
    top_3: List[Dict]
    model_version: str