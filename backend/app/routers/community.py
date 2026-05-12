from datetime import datetime, timezone
from fastapi import APIRouter, Depends
from app.core.database import db
from app.core.deps import get_current_user
from app.schemas.community import CommunityReportCreate


router = APIRouter(prefix="/community", tags=["Community Reports"])


@router.post("/report")
async def create_report(payload: CommunityReportCreate, current_user=Depends(get_current_user)):
    doc = {
        **payload.model_dump(),
        "created_at": datetime.now(timezone.utc),
        "reporter_name": current_user["name"],
        "user_id": current_user["id"],
    }
    inserted = await db.community_reports.insert_one(doc)
    return {"id": str(inserted.inserted_id), "message": "Community report submitted"}


@router.get("/reports")
async def list_reports(limit: int = 20):
    docs = await db.community_reports.find().sort("created_at", -1).limit(limit).to_list(length=limit)
    return [{k: v for k, v in doc.items() if k != '_id'} | {'id': str(doc['_id'])} for doc in docs]
