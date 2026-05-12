import json
from pathlib import Path
from urllib.parse import urlparse
from datetime import datetime
import requests
import whois
from bs4 import BeautifulSoup
from .features import extract_domain, find_keyword_hits, get_root_domain, is_free_email, parse_salary_lpa


BASE_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = BASE_DIR / "data"
SALARY_BENCHMARKS = json.loads((DATA_DIR / "salary_benchmarks.json").read_text(encoding="utf-8"))
COMPANY_WHITELIST = json.loads((DATA_DIR / "company_whitelist.json").read_text(encoding="utf-8"))

PAYMENT_KEYWORDS = ["registration fee", "processing fee", "security deposit", "training fee", "pay now", "refundable deposit", "upi", "wallet"]
URGENCY_KEYWORDS = ["urgent", "immediately", "today", "limited seats", "last chance", "within 1 hour", "act now"]
PHISHING_KEYWORDS = ["share otp", "bank details", "aadhaar", "pan card", "resume upload", "click link", "verify account"]
SUSPICIOUS_TLDS = {"xyz", "top", "click", "live", "work", "site", "info"}
UNOFFICIAL_CHANNELS = {"whatsapp", "telegram"}


def salary_anomaly(role: str, experience_level: str, salary: str | None):
    if not salary:
        return None
    parsed = parse_salary_lpa(salary)
    if parsed is None:
        return None
    key = f"{role} {experience_level}".lower().strip()
    bench = SALARY_BENCHMARKS.get(key)
    if not bench:
        for benchmark_key, benchmark_value in SALARY_BENCHMARKS.items():
            if role.lower() in benchmark_key:
                bench = benchmark_value
                break
    if not bench:
        return None
    if parsed > bench["max_lpa"] * 1.7:
        return f"Offered salary {parsed} LPA is unusually high for {experience_level} {role}. Typical max is around {bench['max_lpa']} LPA."
    if parsed < bench["min_lpa"] * 0.3:
        return f"Offered salary {parsed} LPA is unusually low for {role}, which can also indicate exploitative or fake listings."
    return None


def website_signal(company_name: str, website: str | None):
    if not website:
        return {"risk": 12, "reason": "No company website provided.", "signal": "No website provided"}
    domain = extract_domain(website)
    root = get_root_domain(domain)
    company_key = company_name.lower().strip()
    if company_key in COMPANY_WHITELIST and root not in COMPANY_WHITELIST[company_key]:
        return {"risk": 22, "reason": f"Website domain {root} does not match known official domain for {company_name}.", "signal": f"Domain mismatch: {root}"}
    if root.split(".")[-1] in SUSPICIOUS_TLDS:
        return {"risk": 20, "reason": f"Suspicious top-level domain detected: .{root.split('.')[-1]}", "signal": f"Suspicious TLD {root}"}
    if not website.startswith("https://"):
        return {"risk": 8, "reason": "Website is not using HTTPS.", "signal": "No HTTPS"}
    return {"risk": 0, "reason": None, "signal": f"Website root domain {root} appears normal."}


def email_signal(company_name: str | None, hr_email: str | None):
    if not hr_email:
        return {"risk": 8, "reason": "No HR email shared for verification.", "signal": "No HR email"}
    domain = extract_domain(hr_email)
    root = get_root_domain(domain)
    if is_free_email(root):
        return {"risk": 24, "reason": f"Free email provider used ({root}) instead of corporate domain.", "signal": f"Free email provider: {root}"}
    if company_name and company_name.lower() in COMPANY_WHITELIST and root not in COMPANY_WHITELIST[company_name.lower()]:
        return {"risk": 20, "reason": f"Email domain {root} does not match official company domain.", "signal": f"Email domain mismatch: {root}"}
    return {"risk": 0, "reason": None, "signal": f"Email root domain {root} looks consistent."}


def common_rule_signals(module: str, payload: dict, combined_text: str):
    reasons, phrases = [], []
    risk = 0
    payment_hits = find_keyword_hits(combined_text, PAYMENT_KEYWORDS)
    urgency_hits = find_keyword_hits(combined_text, URGENCY_KEYWORDS)
    phishing_hits = find_keyword_hits(combined_text, PHISHING_KEYWORDS)

    if payment_hits:
        risk += 28
        phrases.extend(payment_hits)
        reasons.append("Detected payment or registration-fee language, which is a strong scam indicator.")
    if urgency_hits:
        risk += 14
        phrases.extend(urgency_hits)
        reasons.append("Urgency-based wording was detected, often used to pressure students into quick decisions.")
    if phishing_hits:
        risk += 18
        phrases.extend(phishing_hits)
        reasons.append("Sensitive-data or phishing-style wording was detected in the content.")

    if module == "message" and payload.get("source", "").lower() in UNOFFICIAL_CHANNELS:
        risk += 8
        reasons.append("Message originated from WhatsApp/Telegram, which needs stronger verification for placement offers.")

    return {"risk": risk, "reasons": reasons, "phrases": phrases}


def company_trust(company_name: str, website: str):
    reasons, recommendations = [], []
    trust = 65
    risk = 35
    domain_signal = website_signal(company_name, website)
    if domain_signal["reason"]:
        reasons.append(domain_signal["reason"])
        risk += domain_signal["risk"]
        trust -= domain_signal["risk"]

    domain = extract_domain(website)
    root = get_root_domain(domain)
    raw_signals = {"domain_signal": domain_signal["signal"]}

    try:
        info = whois.whois(root)
        creation_date = info.creation_date[0] if isinstance(info.creation_date, list) else info.creation_date
        if creation_date:
            age_days = (datetime.utcnow() - creation_date).days
            raw_signals["domain_age_days"] = age_days
            if age_days < 180:
                trust -= 18
                risk += 18
                reasons.append("Domain appears recently created, which is a common sign of fake job sites.")
            elif age_days > 365 * 3:
                trust += 10
                risk -= 10
                reasons.append("Domain age is mature, which increases legitimacy.")
    except Exception:
        reasons.append("Domain age could not be verified automatically.")

    try:
        response = requests.get(website if website.startswith("http") else f"https://{website}", timeout=10)
        raw_signals["http_status"] = response.status_code
        if response.ok:
            trust += 8
            risk -= 8
            soup = BeautifulSoup(response.text, "html.parser")
            page = response.text.lower()
            social_hits = sum(token in page for token in ["linkedin.com", "instagram.com", "x.com", "twitter.com", "facebook.com"])
            raw_signals["social_links_found"] = social_hits
            if social_hits:
                trust += 6
                reasons.append("Website contains social presence indicators.")
            title = soup.title.text.strip() if soup.title else ""
            raw_signals["page_title"] = title
        else:
            trust -= 10
            risk += 10
            reasons.append("Website did not respond successfully during verification.")
    except Exception:
        reasons.append("Website could not be reached during live verification.")
        recommendations.append("Manually check the website in a safe browser and search for independent reviews.")

    trust = max(0, min(100, trust))
    risk = max(0, min(100, risk))
    if trust >= 75:
        prediction = "Genuine"
    elif trust >= 45:
        prediction = "Suspicious"
    else:
        prediction = "Scam"
    recommendations += [
        "Verify the company on LinkedIn and official career portals.",
        "Confirm the domain and recruiter email before paying or sharing documents.",
    ]
    return {
        "scam_probability": round(float(risk), 2),
        "trust_score": int(trust),
        "prediction": prediction,
        "confidence_score": 78.0,
        "reasons": reasons[:6],
        "suspicious_phrases": [],
        "top_model_terms": [],
        "recommendations": recommendations[:5],
        "module": "company",
        "raw_signals": raw_signals,
    }


def url_rule_analysis(url: str):
    parsed = urlparse(url if url.startswith("http") else f"https://{url}")
    domain = parsed.netloc.lower().replace("www.", "")
    root = get_root_domain(domain)
    reasons, risk = [], 0
    if parsed.scheme != "https":
        risk += 12
        reasons.append("URL is not using HTTPS.")
    tld = root.split(".")[-1]
    if tld in SUSPICIOUS_TLDS:
        risk += 28
        reasons.append(f"Suspicious URL top-level domain detected: .{tld}")
    if any(term in domain for term in ["login", "verify", "career", "offer", "job"]):
        risk += 8
    return {"risk": risk, "reasons": reasons, "domain": root}
