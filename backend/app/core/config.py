from pydantic_settings import BaseSettings
from pathlib import Path

class Settings(BaseSettings):
    PROJECT_NAME: str = "F1 Predictor"
    API_V1_STR: str = "/api/v1"
    CACHE_DIR: Path = Path(__file__).parent.parent.parent / "cache"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings = Settings()