from datetime import datetime, timezone
from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from io import BytesIO
from slugify import slugify
from app.core.database import db
from app.core.deps import get_current_user
from app.services.report_service import generate_scan_report


router = APIRouter(prefix="/reports", tags=["Reports"])


def _oid(value: str):
    try:
        return ObjectId(value)
    except InvalidId as exc:
        raise HTTPException(status_code=400, detail="Invalid scan id") from exc


@router.get("")
async def list_reports(current_user=Depends(get_current_user)):
    docs = await db.reports.find({"user_id": current_user["id"]}).sort("created_at", -1).to_list(length=100)
    return [{k: v for k, v in doc.items() if k != '_id'} | {'id': str(doc['_id'])} for doc in docs]


@router.post("/{scan_id}/save")
async def save_report(scan_id: str, current_user=Depends(get_current_user)):
    scan = await db.scans.find_one({"_id": _oid(scan_id), "user_id": current_user["id"]})
    if not scan:
        raise HTTPException(status_code=404, detail="Scan not found")
    existing = await db.reports.find_one({"scan_id": scan_id, "user_id": current_user["id"]})
    if not existing:
        await db.reports.insert_one(
            {
                "scan_id": scan_id,
                "user_id": current_user["id"],
                "title": f"{scan['scan_type'].title()} Report - {scan['result']['prediction']}",
                "created_at": datetime.now(timezone.utc),
            }
        )
    await db.scans.update_one({"_id": _oid(scan_id)}, {"$set": {"saved_report": True}})
    return {"message": "Report saved"}


@router.get("/{scan_id}/pdf")
async def download_report(scan_id: str, current_user=Depends(get_current_user)):
    scan = await db.scans.find_one({"_id": _oid(scan_id), "user_id": current_user["id"]})
    if not scan:
        raise HTTPException(status_code=404, detail="Scan not found")

    pdf_bytes = generate_scan_report(scan, current_user)
    filename = slugify(f"placementsafe-{scan['scan_type']}-{scan['result']['prediction']}") + ".pdf"
    return StreamingResponse(
        BytesIO(pdf_bytes),
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={filename}"},
    )
