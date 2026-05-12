def generate_assistant_reply(question: str, scan: dict | None = None):
    q = question.lower()
    if not scan:
        return {
            "reply": "Upload or select a scan first. I can explain the risk score, suspicious phrases, salary anomaly, domain mismatch, and safe next steps.",
        }

    result = scan["result"]
    if "why" in q or "reason" in q:
        return {
            "reply": f"This {scan['scan_type']} was marked {result['prediction']} mainly because: " + "; ".join(result['reasons'][:5])
        }
    if "safe" in q or "next step" in q or "what should i do" in q:
        return {"reply": "Recommended actions: " + "; ".join(result.get("recommendations", []))}
    if "salary" in q:
        salary_signal = result.get("raw_signals", {}).get("salary_signal")
        return {"reply": f"Salary check result: {salary_signal or 'No salary anomaly signal found for this scan.'}"}
    if "email" in q or "domain" in q:
        domain_signal = result.get("raw_signals", {}).get("domain_signal")
        return {"reply": f"Domain analysis: {domain_signal or 'No strong domain red flags were found.'}"}
    return {
        "reply": f"Risk summary: {result['scam_probability']}% scam probability, trust score {result['trust_score']}/100, confidence {result['confidence_score']}%. Ask me about reasons, domain analysis, salary anomaly, or next steps."
    }
