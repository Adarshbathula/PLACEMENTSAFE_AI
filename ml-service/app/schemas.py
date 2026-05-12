from typing import Any, Literal
from pydantic import BaseModel, EmailStr, Field


class JobScanRequest(BaseModel):
    job_title: str
    company_name: str
    job_description: str
    salary_offered: str | None = None
    employment_type: str | None = None
    work_mode: str | None = None
    company_website_url: str | None = None
    hr_email_id: EmailStr | None = None
    contact_number: str | None = None
    platform_source: str | None = None
    experience_level: str | None = "Fresher"


class MessageScanRequest(BaseModel):
    message: str
    source: str


class EmailScanRequest(BaseModel):
    sender_email: EmailStr | None = None
    subject: str | None = None
    email_body: str


class ScholarshipScanRequest(BaseModel):
    title: str | None = None
    message_or_url: str


class CompanyTrustRequest(BaseModel):
    company_name: str
    website: str


class URLScanRequest(BaseModel):
    url: str
    context: str | None = None


class AnalysisResponse(BaseModel):
    scam_probability: float
    trust_score: int
    prediction: Literal["Genuine", "Suspicious", "Scam"]
    confidence_score: float
    reasons: list[str]
    suspicious_phrases: list[str] = []
    top_model_terms: list[str] = []
    recommendations: list[str] = []
    module: str
    raw_signals: dict[str, Any] = {}
