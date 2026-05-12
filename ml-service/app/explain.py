def combine_signals(module: str, model_probability: float, model_terms: list[str], rule_bundle: dict, extra_reasons: list[str] | None = None, extra_signals: dict | None = None):
    rule_risk = min(rule_bundle.get("risk", 0), 100)
    final_probability = max(0.0, min(100.0, round(0.65 * model_probability + 0.35 * rule_risk, 2)))
    trust_score = max(0, min(100, int(round(100 - final_probability))))

    if final_probability >= 70:
        prediction = "Scam"
    elif final_probability >= 35:
        prediction = "Suspicious"
    else:
        prediction = "Genuine"

    confidence = round(min(99.0, max(55.0, 55 + abs(final_probability - 50) * 0.7 + len(rule_bundle.get("reasons", [])) * 2)), 2)
    reasons = list(dict.fromkeys((rule_bundle.get("reasons", []) + (extra_reasons or []))))[:7]
    if not reasons:
        reasons = ["Text pattern and feature analysis did not reveal major scam indicators."]

    recommendations = [
        "Never pay a registration, training, or document-verification fee.",
        "Verify recruiter identity using the official company website and LinkedIn page.",
        "Cross-check the offer with your college placement cell or trusted seniors.",
        "Do not share OTPs, banking details, or government IDs without verification.",
    ]

    return {
        "scam_probability": final_probability,
        "trust_score": trust_score,
        "prediction": prediction,
        "confidence_score": confidence,
        "reasons": reasons,
        "suspicious_phrases": rule_bundle.get("phrases", [])[:8],
        "top_model_terms": model_terms[:6],
        "recommendations": recommendations,
        "module": module,
        "raw_signals": {**(extra_signals or {}), "model_probability": model_probability, "rule_risk": rule_risk},
    }
