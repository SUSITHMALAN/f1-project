# backend/app/models/prediction.py
import joblib
import pandas as pd
from pathlib import Path
from app.core.config import settings

MODEL_PATH = Path(__file__).parent.parent / "models" / "f1_winner_xgb.joblib"

model = None

def load_model():
    global model
    if model is None:
        if not MODEL_PATH.exists():
            print(f"Warning: model not found at {MODEL_PATH}. Using fallback dummy predictors.")
            return None
        model = joblib.load(MODEL_PATH)
    return model


def predict_for_race(input_data: dict):
    # input_data example: {"year": 2026, "gp": "Singapore", "drivers": [{"driver": "VER", "grid": 1, ...}]}
    # For simplicity — assume you send pre-computed features for top candidates
    
    model = load_model()
    
    # Convert input to DataFrame with same columns as training
    df = pd.DataFrame(input_data["candidates"])
    
    # Make sure columns match training features
    features = ['grid_pos', 'avg_laptime_sec', 'best_laptime_sec', 'laps_completed',
                'avg_s1', 'avg_s2', 'avg_s3', 'avg_speed_i1', 'avg_tyrelife', 'pit_count',
                'track_temp', 'air_temp', 'rain_prob_pct']
    
    for col in features:
        if col not in df.columns:
            df[col] = 0.0  # or better default / fetch real
    
    X = df[features]

    if model is not None:
        probs = model.predict_proba(X)[:, 1]
    else:
        # fallback: soft ranking by grid position and lap time
        df['grid_norm'] = (df['grid_pos'] / df['grid_pos'].max()).fillna(1.0)
        df['lap_norm'] = (df['avg_laptime_sec'] / df['avg_laptime_sec'].max()).fillna(1.0)
        probs = (1.0 - (0.7 * df['grid_norm'] + 0.3 * df['lap_norm'])).clip(0.01, 0.99)

    df['win_prob'] = probs
    top = df.sort_values('win_prob', ascending=False).head(3)

    return {
        "predicted_winner": top.iloc[0].to_dict(),
        "top_3": top.to_dict(orient="records"),
        "model_version": "v1_2026-fallback" if model is None else "v1_2026"
    }