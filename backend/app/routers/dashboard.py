from fastapi import APIRouter, Depends
from app.core.deps import get_current_user
from app.services.analytics_service import build_dashboard_summary


router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/summary")
async def dashboard_summary(current_user=Depends(get_current_user)):
    return await build_dashboard_summary(current_user["id"])
