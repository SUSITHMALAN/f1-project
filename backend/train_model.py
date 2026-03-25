# backend/train_model.py
import fastf1
import pandas as pd
import numpy as np
from pathlib import Path
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, log_loss
from xgboost import XGBClassifier
import joblib
from app.core.config import settings  # reuse config

fastf1.Cache.enable_cache(str(settings.CACHE_DIR))

# ────────────────────────────────────────────────
# CONFIG - change these as needed
YEARS_TO_TRAIN = [2022, 2023, 2024, 2025]          # add 2026 later when full season done
GRAND_PRIX_NAMES = ['Bahrain', 'Saudi Arabia', 'Australia', 'Japan', 'Miami', 'Monaco',
                    'Spain', 'Canada', 'Austria', 'Silverstone', 'Hungary', 'Spa',
                    'Netherlands', 'Monza', 'Azerbaijan', 'Singapore', 'USA', 'Mexico',
                    'Brazil', 'Las Vegas', 'Qatar', 'Abu Dhabi']  # approximate list
# ────────────────────────────────────────────────

def load_race_data(year: int, gp: str):
    try:
        session = fastf1.get_session(year, gp, 'R')
        session.load(laps=True, telemetry=False, weather=True, messages=False)
        
        laps = session.laps
        results = session.results
        weather = session.weather_data
        
        if laps.empty or results.empty:
            return None
        
        # Winner from results
        winner_driver = results.iloc[0]['DriverNumber'] if not results.empty else None
        winner_team = results.iloc[0]['TeamName'] if not results.empty else None
        
        # Aggregate per driver
        driver_stats = laps.groupby('DriverNumber').agg({
            'LapTime': ['mean', 'min', 'count'],
            'Sector1Time': 'mean',
            'Sector2Time': 'mean',
            'Sector3Time': 'mean',
            'SpeedI1': 'mean',   # example speed trap
            'Compound': lambda x: x.mode()[0] if not x.empty else np.nan,  # most used tyre
            'TyreLife': 'mean',
            'PitInTime': 'count'   # rough pit stop count
        }).reset_index()
        
        driver_stats.columns = ['DriverNumber', 'avg_laptime', 'best_laptime', 'laps_completed',
                                'avg_s1', 'avg_s2', 'avg_s3', 'avg_speed_i1', 'common_compound',
                                'avg_tyrelife', 'pit_count']
        
        # Merge qualifying / starting position approx (use first lap position or from results)
        quali_pos = {}
        for drv in results.index:
            quali_pos[results.loc[drv, 'DriverNumber']] = results.loc[drv, 'GridPos'] if 'GridPos' in results.columns else np.nan
        
        driver_stats['grid_pos'] = driver_stats['DriverNumber'].map(quali_pos)
        
        # Simple track/weather features (avg over session)
        if not weather.empty:
            avg_track_temp = weather['TrackTemp'].mean()
            avg_air_temp = weather['AirTemp'].mean()
            rain_prob = (weather['Rainfall'] > 0).mean() * 100
        else:
            avg_track_temp = avg_air_temp = rain_prob = np.nan
        
        driver_stats['track_temp'] = avg_track_temp
        driver_stats['air_temp'] = avg_air_temp
        driver_stats['rain_prob_pct'] = rain_prob
        driver_stats['year'] = year
        driver_stats['gp'] = gp
        
        # Target: is winner?
        driver_stats['is_winner'] = (driver_stats['DriverNumber'] == winner_driver).astype(int)
        
        return driver_stats
    
    except Exception as e:
        print(f"Error loading {year} {gp}: {e}")
        return None


def main():
    all_data = []
    
    for year in YEARS_TO_TRAIN:
        print(f"Processing {year}...")
        for gp in GRAND_PRIX_NAMES:
            df = load_race_data(year, gp)
            if df is not None and not df.empty:
                all_data.append(df)
    
    if not all_data:
        print("No data loaded. Check cache, internet or GP names.")
        return
    
    full_df = pd.concat(all_data, ignore_index=True)
    print(f"Total rows: {len(full_df)}")
    
    # ── Basic cleaning / feature prep ──────────────────────────────────────
    full_df = full_df.dropna(subset=['is_winner', 'grid_pos', 'avg_laptime'])
    full_df['avg_laptime_sec'] = full_df['avg_laptime'].dt.total_seconds()
    full_df['best_laptime_sec'] = full_df['best_laptime'].dt.total_seconds()
    
    # Fill missing
    for col in ['avg_s1', 'avg_s2', 'avg_s3', 'avg_speed_i1', 'avg_tyrelife', 'pit_count']:
        full_df[col] = full_df[col].fillna(full_df[col].median())
    
    # ── Features & target ──────────────────────────────────────────────────
    features = ['grid_pos', 'avg_laptime_sec', 'best_laptime_sec', 'laps_completed',
                'avg_s1', 'avg_s2', 'avg_s3', 'avg_speed_i1', 'avg_tyrelife', 'pit_count',
                'track_temp', 'air_temp', 'rain_prob_pct']
    
    X = full_df[features]
    y = full_df['is_winner']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # ── Train XGBoost ──────────────────────────────────────────────────────
    model = XGBClassifier(
        n_estimators=200,
        max_depth=6,
        learning_rate=0.05,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42,
        eval_metric='logloss',
        scale_pos_weight = (y_train == 0).sum() / (y_train == 1).sum()   # imbalance
    )
    
    model.fit(X_train, y_train)
    
    # Evaluate
    preds = model.predict(X_test)
    probs = model.predict_proba(X_test)[:, 1]
    
    print("\nAccuracy:", accuracy_score(y_test, preds))
    print("Log Loss:", log_loss(y_test, probs))
    
    # Save model
    model_path = Path(__file__).parent / "models" / "f1_winner_xgb.joblib"
    joblib.dump(model, model_path)
    print(f"Model saved → {model_path}")
    
    # Optional: save feature importance
    importance = pd.DataFrame({
        'feature': features,
        'importance': model.feature_importances_
    }).sort_values('importance', ascending=False)
    print("\nFeature Importance:\n", importance.head(10))


if __name__ == "__main__":
    main()

# At top of train_model.py
from app.services.f1_utils import load_circuits

circuits = load_circuits()
# Filter to more modern/relevant ones (optional - speeds up training)
recent_circuits = circuits[
    circuits['circuitId'].isin([3,13,14,15,24,69,70,73,77,78,79,80])   # bahrain, spa, monza, singapore, yas_marina, cota, red_bull_ring, baku, jeddah, losail, miami, vegas
]['circuitRef'].tolist()

# Then in main():
for year in YEARS_TO_TRAIN:
    for circuit_ref in recent_circuits:   # ← changed from GRAND_PRIX_NAMES
        df = load_race_data(year, circuit_ref)   # ← now takes circuit_ref
        if df is not None and not df.empty:
            all_data.append(df)

YEARS_TO_TRAIN = [2022, 2023, 2024, 2025]          # ← remove 2026 for now, or keep only if you want partial data

# Replace the GRAND_PRIX_NAMES list (or the recent_circuits part if you already updated it)
# Use this smaller, more reliable set of circuits that are almost always run:

recent_circuits = [
    'bahrain', 'jeddah', 'albert_park', 'suzuka', 'miami', 'imola', 'monaco',
    'catalunya', 'canada', 'red_bull_ring', 'silverstone', 'hungaroring',
    'spa', 'zandvoort', 'monza', 'baku', 'singapore', 'austin', 'mexico',
    'interlagos', 'vegas', 'qatar', 'yas_marina'   # added marina_bay later if wanted
]
# In main() loop — use recent_circuits instead of full list
for year in YEARS_TO_TRAIN:
    print(f"Processing {year}...")
    for circuit_ref in recent_circuits:
        df = load_race_data(year, circuit_ref)
        if df is not None and not df.empty:
            all_data.append(df)