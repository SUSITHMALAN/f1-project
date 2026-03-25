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