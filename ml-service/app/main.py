from fastapi import FastAPI
from .inference import engine
from .schemas import CompanyTrustRequest, EmailScanRequest, JobScanRequest, MessageScanRequest, ScholarshipScanRequest, URLScanRequest
from .training import METRICS_PATH
import json


app = FastAPI(title="PlacementSafe AI ML Service", version="1.0.0")


@app.get("/")
async def root():
    return {"message": "PlacementSafe AI ML service is running"}


@app.get("/health")
async def health():
    metrics = json.loads(METRICS_PATH.read_text(encoding="utf-8")) if METRICS_PATH.exists() else None
    return {"status": "ok", "best_model": metrics.get("best_model") if metrics else None}


@app.post("/analyze/job")
async def analyze_job(payload: JobScanRequest):
    return engine.analyze_job(payload.model_dump(mode="json"))


@app.post("/analyze/message")
async def analyze_message(payload: MessageScanRequest):
    return engine.analyze_message(payload.model_dump(mode="json"))


@app.post("/analyze/email")
async def analyze_email(payload: EmailScanRequest):
    return engine.analyze_email(payload.model_dump(mode="json"))


@app.post("/analyze/scholarship")
async def analyze_scholarship(payload: ScholarshipScanRequest):
    return engine.analyze_scholarship(payload.model_dump(mode="json"))


@app.post("/analyze/url")
async def analyze_url(payload: URLScanRequest):
    return engine.analyze_url(payload.model_dump(mode="json"))


@app.post("/analyze/company")
async def analyze_company(payload: CompanyTrustRequest):
    return engine.analyze_company(payload.model_dump(mode="json"))
