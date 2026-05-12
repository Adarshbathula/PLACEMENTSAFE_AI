from pathlib import Path
import pandas as pd


BASE_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = BASE_DIR / "data"


SAFE_TEMPLATES = [
    "{company} is hiring a {role} through its official careers website with no registration fee.",
    "Verified internship from {company}. Candidates must complete assessment and interview via company email.",
    "University approved placement drive for {role} at {company} with official portal and recruiter domain.",
]

SCAM_TEMPLATES = [
    "Urgent {company} job alert for {role}. Pay security deposit immediately on WhatsApp to confirm seat.",
    "Direct joining for {role} at {company} with salary {salary}. No interview. Telegram recruiter asking for payment.",
    "Offer letter guaranteed for {company}. Share Aadhaar, PAN, bank details, and registration fee today.",
]

COMPANIES = ["Amazon", "Infosys", "TCS", "Google", "Microsoft", "Wipro", "Accenture", "Deloitte"]
ROLES = ["Software Engineer Fresher", "Data Analyst Intern", "Java Developer Fresher", "Frontend Developer Intern"]
SALARIES = ["25 LPA", "18 LPA", "30 LPA", "40 LPA"]


def _synthetic_rows():
    rows = []
    for company in COMPANIES:
        for role in ROLES:
            for template in SAFE_TEMPLATES:
                rows.append({"text": template.format(company=company, role=role, salary="6 LPA"), "label": 0, "category": "job"})
            for template, salary in zip(SCAM_TEMPLATES, SALARIES):
                rows.append({"text": template.format(company=company, role=role, salary=salary), "label": 1, "category": "job"})
    scholarship_safe = [
        "Official scholarship application published on university domain with no processing fee.",
        "Government fellowship notice from verified academic portal.",
    ]
    scholarship_scam = [
        "Pay scholarship approval charge today to release your grant immediately.",
        "Fake fellowship link asks for card payment and urgent action within one hour.",
    ]
    rows += [{"text": text, "label": 0, "category": "scholarship"} for text in scholarship_safe]
    rows += [{"text": text, "label": 1, "category": "scholarship"} for text in scholarship_scam]
    return rows


def load_training_dataframe() -> pd.DataFrame:
    frames = []
    for filename in ["sample_fake_jobs.csv", "sample_scam_messages.csv"]:
        path = DATA_DIR / filename
        if path.exists():
            frames.append(pd.read_csv(path))
    synthetic = pd.DataFrame(_synthetic_rows())
    if frames:
        frames.append(synthetic)
        df = pd.concat(frames, ignore_index=True)
    else:
        df = synthetic
    df = df.dropna(subset=["text", "label"]).drop_duplicates(subset=["text"]).reset_index(drop=True)
    return df
