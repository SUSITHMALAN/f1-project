# backend/app/services/f1_utils.py

import pandas as pd
from pathlib import Path

CIRCUITS_PATH = Path(__file__).parent.parent.parent / "data" / "raw" / "circuits.csv"

def load_circuits() -> pd.DataFrame:
    if not CIRCUITS_PATH.exists():
        raise FileNotFoundError(f"circuits.csv not found at {CIRCUITS_PATH}")
    df = pd.read_csv(CIRCUITS_PATH)
    df['circuitRef'] = df['circuitRef'].astype(str).str.strip()
    df['name'] = df['name'].str.strip()
    return df


def get_circuit_ref_from_name(partial_name: str) -> str | None:
    df = load_circuits()
    match = df[df['name'].str.contains(partial_name, case=False, na=False)]
    if len(match) == 1:
        return match['circuitRef'].iloc[0]
    elif len(match) > 1:
        print("Multiple matches found:", match[['circuitRef', 'name']].to_dict('records'))
        return None
    return None


def get_circuit_info(ref: str) -> dict | None:
    df = load_circuits()
    row = df[df['circuitRef'] == ref]
    if row.empty:
        return None
    return row.iloc[0].to_dict()