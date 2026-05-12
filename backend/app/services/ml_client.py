import httpx
from app.core.config import settings


class MLServiceError(Exception):
    pass


async def call_ml(endpoint: str, payload: dict):
    url = f"{settings.ml_service_url}{endpoint}"
    try:
        async with httpx.AsyncClient(timeout=60) as client:
            response = await client.post(url, json=payload)
            response.raise_for_status()
            return response.json()
    except httpx.HTTPError as exc:
        raise MLServiceError(f"ML service unavailable: {exc}") from exc
