from fastapi import APIRouter
from app.models.schemas import PredictionRequest, PredictionResponse

router = APIRouter()

@router.get("/health")
def health_check():
    return {"status": "ok"}

@router.post("/predict", response_model=PredictionResponse)
def predict_winner(payload: PredictionRequest):
    from app.models.prediction import predict_for_race
    result = predict_for_race(payload.dict())
    return PredictionResponse(**result)

@router.get("/circuits")
def list_circuits():
    from app.services.f1_utils import load_circuits
    df = load_circuits()
    # Return sorted by name, useful fields only
    df = df.sort_values('name')
    return df[['circuitId', 'circuitRef', 'name', 'location', 'country']].to_dict(orient="records")

@router.get("/qualifying-candidates")
def get_qualifying_candidates_route(year: int, gp: str):
    from app.services.f1_data import get_qualifying_candidates
    return get_qualifying_candidates(year, gp)

@router.get("/season/{year}/races")
def get_season_races(year: int):
    import httpx
    url = f"https://api.jolpi.ca/ergast/f1/{year}/?limit=30"
    try:
        r = httpx.get(url, timeout=15, follow_redirects=True)
        r.raise_for_status()
        races_raw = r.json()["MRData"]["RaceTable"]["Races"]
        return [
            {
                "round": int(race["round"]),
                "raceName": race["raceName"],
                "country": race["Circuit"]["Location"]["country"],
                "date": race["date"],
                "circuitRef": race["Circuit"]["circuitId"],
            }
            for race in races_raw
        ]
    except Exception as e:
        print(f"Error fetching races for {year}: {e}")
        return []

@router.get("/season/{year}/races/{round}/results")
def get_race_results(year: int, round: int):
    import httpx
    url = f"https://api.jolpi.ca/ergast/f1/{year}/{round}/results/?limit=30"
    try:
        r = httpx.get(url, timeout=15, follow_redirects=True)
        r.raise_for_status()
        results_raw = r.json()["MRData"]["RaceTable"]["Races"]
        if not results_raw:
            return []
        return results_raw[0]["Results"]
    except Exception as e:
        print(f"Error fetching results for {year} round {round}: {e}")
        return []

@router.get("/season/{year}/races/{round}/laps")
def get_race_laps(year: int, round: int):
    import httpx
    try:
        all_laps = []
        offset = 0
        limit = 100
        while True:
            url = f"https://api.jolpi.ca/ergast/f1/{year}/{round}/laps/?limit={limit}&offset={offset}"
            r = httpx.get(url, timeout=20, follow_redirects=True)
            r.raise_for_status()
            body = r.json()["MRData"]
            total = int(body["total"])
            laps_data = body["RaceTable"]["Races"]
            if not laps_data:
                break
            all_laps.extend(laps_data[0]["Laps"])
            offset += limit
            if offset >= total:
                break

        if not all_laps:
            return {"data": [], "drivers": []}

        lap_dict: dict = {}
        driver_set: set = set()
        for lap_entry in all_laps:
            lap_num = int(lap_entry["number"])
            for timing in lap_entry["Timings"]:
                drv = timing["driverId"].upper()[:3]
                driver_set.add(drv)
                time_str = timing["time"]
                try:
                    parts = time_str.split(":")
                    secs = float(parts[0]) * 60 + float(parts[1])
                except Exception:
                    secs = None
                if lap_num not in lap_dict:
                    lap_dict[lap_num] = {}
                if secs and secs < 300:
                    lap_dict[lap_num][drv] = secs

        drivers = sorted(driver_set)
        data = []
        for lap_num in sorted(lap_dict.keys()):
            row: dict = {"lap": lap_num}
            for drv in drivers:
                row[drv] = lap_dict[lap_num].get(drv)
            data.append(row)

        return {"data": data, "drivers": drivers}
    except Exception as e:
        print(f"Error fetching laps for {year} round {round}: {e}")
        return {"data": [], "drivers": []}