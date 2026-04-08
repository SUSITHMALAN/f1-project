import fastf1
import pandas as pd
import numpy as np
from pathlib import Path
from .f1_utils import load_circuits, get_circuit_info
from ..core.config import settings

# Enable cache
if not settings.CACHE_DIR.exists():
    settings.CACHE_DIR.mkdir(parents=True, exist_ok=True)
fastf1.Cache.enable_cache(str(settings.CACHE_DIR))

def get_qualifying_candidates(year: int, circuit_ref: str) -> list:
    """
    Fetches real qualifying results and telemetry for a given race and year.
    Returns a list of dicts matching the Candidate schema.
    """
    try:
        # Load qualifying session
        session = fastf1.get_session(year, circuit_ref, 'Q')
        session.load(laps=True, telemetry=False, weather=True, messages=False)

        if session.laps.empty:
            return []

        laps = session.laps
        results = session.results
        weather = session.weather_data

        # Aggregate driver stats
        driver_stats = laps.groupby('DriverNumber').agg({
            'LapTime': ['mean', 'min', 'count'],
            'Sector1Time': 'mean',
            'Sector2Time': 'mean',
            'Sector3Time': 'mean',
            'SpeedI1': 'mean',
            'TyreLife': 'mean',
            'PitInTime': 'count'
        }).reset_index()

        driver_stats.columns = [
            'DriverNumber', 'avg_laptime', 'best_laptime', 'laps_completed',
            'avg_s1', 'avg_s2', 'avg_s3', 'avg_speed_i1', 'avg_tyrelife', 'pit_count'
        ]

        # Convert Timedelta to seconds
        for col in ['avg_laptime', 'best_laptime', 'avg_s1', 'avg_s2', 'avg_s3']:
            driver_stats[col + '_sec'] = driver_stats[col].dt.total_seconds()

        # Merge grid position from results
        # In Qualifying session, 'Position' is the qualifying rank (which becomes grid pos)
        # Note: Position is 1-indexed
        quali_map = results[['DriverNumber', 'Position']].set_index('DriverNumber')['Position'].to_dict()
        driver_stats['grid_pos'] = driver_stats['DriverNumber'].map(quali_map)

        # Weather data (avg)
        if not weather.empty:
            track_temp = weather['TrackTemp'].mean()
            air_temp = weather['AirTemp'].mean()
            rain_prob = (weather['Rainfall'] > 0).mean() * 100
        else:
            track_temp, air_temp, rain_prob = 30.0, 20.0, 0.0 # Defaults

        # Build final list of candidates
        candidates = []
        # Get driver codes
        driver_codes = results[['DriverNumber', 'Abbreviation']].set_index('DriverNumber')['Abbreviation'].to_dict()

        # Sort by grid position
        driver_stats = driver_stats.sort_values('grid_pos')
        
        # Take top 20 or available
        for _, row in driver_stats.head(20).iterrows():
            if np.isnan(row['grid_pos']): continue
            
            candidates.append({
                "driver": driver_codes.get(row['DriverNumber'], str(row['DriverNumber'])),
                "grid_pos": float(row['grid_pos']),
                "avg_laptime_sec": float(row['avg_laptime_sec']),
                "best_laptime_sec": float(row['best_laptime_sec']),
                "laps_completed": float(row['laps_completed']),
                "avg_s1": float(row['avg_s1_sec']),
                "avg_s2": float(row['avg_s2_sec']),
                "avg_s3": float(row['avg_s3_sec']),
                "avg_speed_i1": float(row['avg_speed_i1']) if not np.isnan(row['avg_speed_i1']) else 250.0,
                "avg_tyrelife": float(row['avg_tyrelife']) if not np.isnan(row['avg_tyrelife']) else 5.0,
                "pit_count": float(row['pit_count']),
                "track_temp": float(track_temp),
                "air_temp": float(air_temp),
                "rain_prob_pct": float(rain_prob)
            })

        return candidates

    except Exception as e:
        print(f"Error fetching qualifying data: {e}")
        return []

def load_race_data(year: int, circuit_ref: str, session_type: str = 'R'):
    # Keep original function signature for compatibility with train_model.py
    try:
        session = fastf1.get_session(year, circuit_ref, session_type)
        session.load(laps=True, telemetry=False, weather=True, messages=False)

        if session.laps.empty:
            return None
        
        # (This remains a helper for the training script)
        return session.laps 

    except Exception as e:
        print(f"Failed {year} {circuit_ref}: {str(e)}")
        return None