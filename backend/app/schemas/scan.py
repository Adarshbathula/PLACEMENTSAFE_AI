from datetime import datetime
from typing import Any, Literal
from pydantic import BaseModel, EmailStr, Field, HttpUrl


PlatformSource = Literal["LinkedIn", "Naukri", "Internshala", "WhatsApp", "Telegram", "Unknown"]
WorkMode = Literal["Remote", "Hybrid", "Onsite"]
EmploymentType = Literal["Internship", "Full-time", "Part-time", "Contract", "Freelance"]
PredictionLabel = Literal["Genuine", "Suspicious", "Scam"]
ScanType = Literal["job", "message", "email", "company", "scholarship", "url"]


class JobScanRequest(BaseModel):
    job_title: str = Field(min_length=2, max_length=150)
    company_name: str = Field(min_length=2, max_length=120)
    job_description: str = Field(min_length=10, max_length=10000)
    salary_offered: str | None = Field(default=None, max_length=80)
    employment_type: EmploymentType = "Full-time"
    work_mode: WorkMode = "Remote"
    company_website_url: str | None = None
    hr_email_id: EmailStr | None = None
    contact_number: str | None = Field(default=None, max_length=30)
    platform_source: PlatformSource = "Unknown"
    experience_level: str = Field(default="Fresher", max_length=40)


class MessageScanRequest(BaseModel):
    message: str = Field(min_length=5, max_length=5000)
    source: Literal["WhatsApp", "Telegram"]


class EmailScanRequest(BaseModel):
    sender_email: EmailStr | None = None
    subject: str | None = Field(default=None, max_length=200)
    email_body: str = Field(min_length=10, max_length=8000)


class ScholarshipScanRequest(BaseModel):
    title: str | None = Field(default=None, max_length=200)
    message_or_url: str = Field(min_length=5, max_length=8000)


class CompanyTrustRequest(BaseModel):
    company_name: str = Field(min_length=2, max_length=120)
    website: str = Field(min_length=4, max_length=300)


class URLScanRequest(BaseModel):
    url: str = Field(min_length=4, max_length=500)
    context: str | None = Field(default=None, max_length=2000)


class RiskAssessment(BaseModel):
    scam_probability: float
    trust_score: int
    prediction: PredictionLabel
    confidence_score: float
    reasons: list[str]
    suspicious_phrases: list[str] = []
    top_model_terms: list[str] = []
    recommendations: list[str] = []
    module: ScanType
    raw_signals: dict[str, Any] = {}


class ScanRecordOut(BaseModel):
    id: str
    scan_type: ScanType
    input_data: dict[str, Any]
    result: RiskAssessment
    created_at: datetime
    saved_report: bool = False
