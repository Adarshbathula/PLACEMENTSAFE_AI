from datetime import datetime, timezone
from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, Depends, HTTPException
from app.core.database import db
from app.core.deps import get_current_user
from app.core.rate_limit import rate_limit
from app.schemas.scan import (
    EmailScanRequest,
    JobScanRequest,
    MessageScanRequest,
    ScholarshipScanRequest,
    ScanRecordOut,
    URLScanRequest,
)
from app.services.assistant_service import generate_assistant_reply
from app.services.ml_client import MLServiceError, call_ml


router = APIRouter(prefix="/scans", tags=["Scans"])


def _oid(value: str):
    try:
        return ObjectId(value)
    except InvalidId as exc:
        raise HTTPException(status_code=400, detail="Invalid scan id") from exc


async def _save_scan(user_id: str, scan_type: str, payload: dict, result: dict):
    scan_doc = {
        "user_id": user_id,
        "scan_type": scan_type,
        "input_data": payload,
        "result": result,
        "created_at": datetime.now(timezone.utc),
        "saved_report": False,
    }
    inserted = await db.scans.insert_one(scan_doc)
    scan_doc["_id"] = inserted.inserted_id
    return scan_doc


@router.post("/job", dependencies=[Depends(rate_limit(30, 60))])
async def scan_job(payload: JobScanRequest, current_user=Depends(get_current_user)):
    try:
        result = await call_ml("/analyze/job", payload.model_dump())
    except MLServiceError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    scan = await _save_scan(current_user["id"], "job", payload.model_dump(mode="json"), result)
    return {"id": str(scan["_id"]), "result": result}


@router.post("/message", dependencies=[Depends(rate_limit(30, 60))])
async def scan_message(payload: MessageScanRequest, current_user=Depends(get_current_user)):
    try:
        result = await call_ml("/analyze/message", payload.model_dump(mode="json"))
    except MLServiceError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    scan = await _save_scan(current_user["id"], "message", payload.model_dump(mode="json"), result)
    return {"id": str(scan["_id"]), "result": result}


@router.post("/email", dependencies=[Depends(rate_limit(30, 60))])
async def scan_email(payload: EmailScanRequest, current_user=Depends(get_current_user)):
    try:
        result = await call_ml("/analyze/email", payload.model_dump(mode="json"))
    except MLServiceError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    scan = await _save_scan(current_user["id"], "email", payload.model_dump(mode="json"), result)
    return {"id": str(scan["_id"]), "result": result}


@router.post("/scholarship", dependencies=[Depends(rate_limit(30, 60))])
async def scan_scholarship(payload: ScholarshipScanRequest, current_user=Depends(get_current_user)):
    try:
        result = await call_ml("/analyze/scholarship", payload.model_dump(mode="json"))
    except MLServiceError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    scan = await _save_scan(current_user["id"], "scholarship", payload.model_dump(mode="json"), result)
    return {"id": str(scan["_id"]), "result": result}


@router.post("/url", dependencies=[Depends(rate_limit(30, 60))])
async def scan_url(payload: URLScanRequest, current_user=Depends(get_current_user)):
    try:
        result = await call_ml("/analyze/url", payload.model_dump(mode="json"))
    except MLServiceError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    scan = await _save_scan(current_user["id"], "url", payload.model_dump(mode="json"), result)
    return {"id": str(scan["_id"]), "result": result}


@router.get("/history")
async def history(current_user=Depends(get_current_user), limit: int = 50):
    cursor = db.scans.find({"user_id": current_user["id"]}).sort("created_at", -1).limit(limit)
    documents = await cursor.to_list(length=limit)
    return [
        {
            "id": str(doc["_id"]),
            "scan_type": doc["scan_type"],
            "input_data": doc["input_data"],
            "result": doc["result"],
            "created_at": doc["created_at"],
            "saved_report": doc.get("saved_report", False),
        }
        for doc in documents
    ]


@router.get("/history/{scan_id}")
async def history_item(scan_id: str, current_user=Depends(get_current_user)):
    document = await db.scans.find_one({"_id": _oid(scan_id), "user_id": current_user["id"]})
    if not document:
        raise HTTPException(status_code=404, detail="Scan not found")
    return {
        "id": str(document["_id"]),
        "scan_type": document["scan_type"],
        "input_data": document["input_data"],
        "result": document["result"],
        "created_at": document["created_at"],
        "saved_report": document.get("saved_report", False),
    }


@router.delete("/history/{scan_id}")
async def delete_history(scan_id: str, current_user=Depends(get_current_user)):
    result = await db.scans.delete_one({"_id": _oid(scan_id), "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Scan not found")
    await db.reports.delete_many({"scan_id": scan_id, "user_id": current_user["id"]})
    return {"message": "Scan deleted"}


@router.post("/assistant/chat")
async def scan_assistant(payload: dict, current_user=Depends(get_current_user)):
    scan = None
    if payload.get("scan_id"):
        scan = await db.scans.find_one({"_id": _oid(payload["scan_id"]), "user_id": current_user["id"]})
    return generate_assistant_reply(payload.get("message", ""), scan)
