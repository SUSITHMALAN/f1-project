# ... existing imports ...
from .f1_utils import load_circuits, get_circuit_info

def load_race_data(year: int, circuit_ref: str, session_type: str = 'R'):
    try:
        session = fastf1.get_session(year, circuit_ref, session_type)
        session.load(laps=True, telemetry=False, weather=True, messages=False)

        if session.laps.empty:
            return None

        laps = session.laps
        results = session.results
        weather = session.weather_data

        winner_driver = results.iloc[0]['DriverNumber'] if not results.empty else None

        # ── Driver stats (per driver) ────────────────────────────────
        driver_stats = laps.groupby('DriverNumber').agg({
            'LapTime': ['mean', 'min', 'count'],
            'Sector1Time': 'mean',
            'Sector2Time': 'mean',
            'Sector3Time': 'mean',
            # ... other interesting columns ...
        }).reset_index()

        driver_stats.columns = ['DriverNumber', 'avg_laptime', 'best_laptime', 'laps_completed',
                                'avg_s1', 'avg_s2', 'avg_s3']

        driver_stats['avg_laptime_sec'] = driver_stats['avg_laptime'].dt.total_seconds()
        driver_stats['best_laptime_sec'] = driver_stats['best_laptime'].dt.total_seconds()

        # Add circuit features
        circuit = get_circuit_info(circuit_ref)
        if circuit:
            driver_stats['circuit_altitude'] = circuit.get('alt', 0)
            driver_stats['circuit_country'] = circuit.get('country', 'Unknown')
            # You can add lat/lng later if you want distance-based features (driver home advantage)

        # ... rest of your code (grid pos, is_winner, etc.) ...

        driver_stats['year'] = year
        driver_stats['circuitRef'] = circuit_ref

        return driver_stats

    except Exception as e:
        print(f"Failed {year} {circuit_ref}: {str(e)}")
        return None