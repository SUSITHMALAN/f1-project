from fastapi import FastAPI

app = FastAPI(title="Test API")

@app.get("/health")
def health():
    return {"status": "ok"}
