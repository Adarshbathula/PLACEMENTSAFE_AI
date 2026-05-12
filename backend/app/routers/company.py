from datetime import datetime, timezone
from fastapi import APIRouter, Depends
from app.core.database import db
from app.core.deps import get_current_user
from app.core.rate_limit import rate_limit
from app.schemas.scan import CompanyTrustRequest
from fastapi import HTTPException
from app.services.ml_client import MLServiceError, call_ml


router = APIRouter(prefix="/company", tags=["Company Analyzer"])


@router.post("/analyze", dependencies=[Depends(rate_limit(20, 60))])
async def analyze_company(payload: CompanyTrustRequest, current_user=Depends(get_current_user)):
    try:
        result = await call_ml("/analyze/company", payload.model_dump(mode="json"))
    except MLServiceError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    scan_doc = {
        "user_id": current_user["id"],
        "scan_type": "company",
        "input_data": payload.model_dump(mode="json"),
        "result": result,
        "created_at": datetime.now(timezone.utc),
        "saved_report": False,
    }
    inserted = await db.scans.insert_one(scan_doc)
    return {"id": str(inserted.inserted_id), "result": result}
