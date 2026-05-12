from collections import defaultdict
from datetime import datetime
from app.core.database import db


async def build_dashboard_summary(user_id: str):
    cursor = db.scans.find({"user_id": user_id}).sort("created_at", -1)
    scans = await cursor.to_list(length=500)
    total = len(scans)
    scam_jobs = sum(1 for s in scans if s["result"]["prediction"] == "Scam")
    safe_jobs = sum(1 for s in scans if s["result"]["prediction"] == "Genuine")
    suspicious = sum(1 for s in scans if s["result"]["prediction"] == "Suspicious")

    monthly = defaultdict(lambda: {"label": "", "key": "", "total": 0, "scam": 0, "safe": 0})
    module_risk = defaultdict(list)
    recent = []

    for scan in scans:
        month_key = scan["created_at"].strftime("%Y-%m")
        monthly[month_key]["label"] = scan["created_at"].strftime("%b %Y")
        monthly[month_key]["key"] = month_key
        monthly[month_key]["total"] += 1
        if scan["result"]["prediction"] == "Scam":
            monthly[month_key]["scam"] += 1
        if scan["result"]["prediction"] == "Genuine":
            monthly[month_key]["safe"] += 1
        module_risk[scan["scan_type"]].append(scan["result"]["scam_probability"])
        if len(recent) < 6:
            recent.append(
                {
                    "id": str(scan["_id"]),
                    "scan_type": scan["scan_type"],
                    "prediction": scan["result"]["prediction"],
                    "company_or_subject": scan["input_data"].get("company_name")
                    or scan["input_data"].get("subject")
                    or scan["input_data"].get("title")
                    or scan["input_data"].get("url")
                    or "Quick Scan",
                    "created_at": scan["created_at"],
                }
            )

    risk_trends = [
        {"module": module, "avgRisk": round(sum(values) / max(len(values), 1), 2)}
        for module, values in module_risk.items()
    ]

    saved_reports = await db.reports.count_documents({"user_id": user_id})

    return {
        "stats": {
            "total_scans": total,
            "scam_detected": scam_jobs,
            "safe_opportunities": safe_jobs,
            "suspicious": suspicious,
            "saved_reports": saved_reports,
        },
        "activity": [{k: v for k, v in item.items() if k != 'key'} for item in sorted(monthly.values(), key=lambda item: item['key'])],
        "risk_trends": risk_trends,
        "recent_scans": recent,
    }
