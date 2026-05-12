from datetime import datetime
from pydantic import BaseModel, Field


class CommunityReportCreate(BaseModel):
    title: str = Field(min_length=5, max_length=200)
    description: str = Field(min_length=10, max_length=5000)
    scam_type: str = Field(min_length=3, max_length=80)
    source: str = Field(min_length=2, max_length=80)


class CommunityReportOut(BaseModel):
    id: str
    title: str
    description: str
    scam_type: str
    source: str
    created_at: datetime
    reporter_name: str
