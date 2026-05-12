from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "PlacementSafe AI API"
    api_v1_prefix: str = "/api/v1"
    debug: bool = True
    secret_key: str = "change-me"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24
    mongodb_uri: str = "mongodb://localhost:27017"
    mongodb_db: str = "placementsafe"
    ml_service_url: str = "http://localhost:8001"
    frontend_url: str = "http://localhost:5173"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


settings = Settings()
