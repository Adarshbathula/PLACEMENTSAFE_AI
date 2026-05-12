import re
from urllib.parse import urlparse
from sklearn.feature_extraction.text import ENGLISH_STOP_WORDS


FREE_EMAIL_PROVIDERS = {"gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "proton.me", "protonmail.com"}


def clean_text(text: str) -> str:
    text = (text or "").lower()
    text = re.sub(r"https?://\S+", " URLTOKEN ", text)
    text = re.sub(r"[^a-z0-9@.₹$%\s]", " ", text)
    tokens = [token for token in text.split() if token not in ENGLISH_STOP_WORDS]
    return " ".join(tokens)


def build_unified_text(module: str, payload: dict) -> str:
    if module == "job":
        fields = [
            payload.get("job_title", ""),
            payload.get("company_name", ""),
            payload.get("job_description", ""),
            payload.get("salary_offered", ""),
            payload.get("employment_type", ""),
            payload.get("work_mode", ""),
            payload.get("company_website_url", ""),
            payload.get("hr_email_id", ""),
            payload.get("contact_number", ""),
            payload.get("platform_source", ""),
            payload.get("experience_level", ""),
        ]
    elif module == "message":
        fields = [payload.get("source", ""), payload.get("message", "")]
    elif module == "email":
        fields = [payload.get("sender_email", ""), payload.get("subject", ""), payload.get("email_body", "")]
    elif module == "scholarship":
        fields = [payload.get("title", ""), payload.get("message_or_url", "")]
    elif module == "url":
        fields = [payload.get("url", ""), payload.get("context", "")]
    else:
        fields = list(payload.values())
    return clean_text(f"{module} " + " ".join(str(field or "") for field in fields))


def extract_domain(value: str | None) -> str:
    if not value:
        return ""
    raw = value.strip().lower()
    if "@" in raw and not raw.startswith("http"):
        return raw.split("@")[-1]
    if not raw.startswith("http"):
        raw = f"https://{raw}"
    parsed = urlparse(raw)
    return parsed.netloc.lower().replace("www.", "")


def get_root_domain(domain: str) -> str:
    if not domain:
        return ""
    parts = domain.split(".")
    return ".".join(parts[-2:]) if len(parts) >= 2 else domain


def is_free_email(domain: str) -> bool:
    return get_root_domain(domain) in FREE_EMAIL_PROVIDERS


def find_keyword_hits(text: str, keywords: list[str]) -> list[str]:
    lowered = (text or "").lower()
    hits = []
    for keyword in keywords:
        if keyword.lower() in lowered:
            hits.append(keyword)
    return hits[:8]


def parse_salary_lpa(salary: str | None) -> float | None:
    if not salary:
        return None
    text = salary.lower().replace(",", "")
    match = re.search(r"(\d+(?:\.\d+)?)", text)
    if not match:
        return None
    value = float(match.group(1))
    if "per week" in text:
        annual = value * 52 / 100000
        return round(annual, 2)
    if "per month" in text:
        annual = value * 12 / 100000
        return round(annual, 2)
    if "lpa" in text or "lac" in text or "lakh" in text:
        return value
    if "k" in text and value < 500:
        return round(value * 12 / 100, 2)
    if "₹" in text or "rs" in text or "rupee" in text:
        if value > 1000:
            return round(value / 100000, 2)
    return value
