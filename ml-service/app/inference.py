from pathlib import Path
import os
import joblib
import numpy as np
from .explain import combine_signals
from .features import build_unified_text, extract_domain, get_root_domain
from .rules import common_rule_signals, company_trust, email_signal, salary_anomaly, url_rule_analysis, website_signal
from .training import ARTIFACT_PATH, train_and_save_model


class PlacementSafeEngine:
    def __init__(self):
        self.artifact = None
        self.load()

    def load(self):
        if not ARTIFACT_PATH.exists():
            self.artifact = train_and_save_model()
        else:
            self.artifact = joblib.load(ARTIFACT_PATH)

    def _predict_model_probability(self, text: str):
        vectorizer = self.artifact["vectorizer"]
        models = self.artifact["models"]
        x = vectorizer.transform([text])
        dense = x.toarray()
        probabilities = {}
        for name, model in models.items():
            if hasattr(model, "predict_proba"):
                if name in {"random_forest", "xgboost"}:
                    prob = float(model.predict_proba(dense)[0][1])
                else:
                    prob = float(model.predict_proba(x)[0][1])
            else:
                if name in {"random_forest", "xgboost"}:
                    pred = int(model.predict(dense)[0])
                else:
                    pred = int(model.predict(x)[0])
                prob = 0.85 if pred == 1 else 0.15
            probabilities[name] = prob
        metrics = self.artifact.get("metrics", {})
        weights = {name: max(0.1, metrics.get(name, {}).get("f1", 0.5)) for name in probabilities}
        weighted = sum(probabilities[name] * weights[name] for name in probabilities) / sum(weights.values())
        return round(weighted * 100, 2), probabilities

    def _top_terms(self, text: str):
        tokens = set(text.split())
        terms = [term for term in self.artifact.get("top_positive_tokens", []) if term in tokens]
        return terms[:6]

    def analyze_job(self, payload: dict):
        text = build_unified_text("job", payload)
        model_prob, model_breakdown = self._predict_model_probability(text)
        rule_bundle = common_rule_signals("job", payload, text)
        extra_reasons = []
        extra_signals = {"model_breakdown": model_breakdown}

        salary_signal = salary_anomaly(payload.get("job_title", ""), payload.get("experience_level", "Fresher"), payload.get("salary_offered"))
        if salary_signal:
            rule_bundle["risk"] += 20
            extra_reasons.append("Suspicious salary pattern detected for the role and experience level.")
            extra_signals["salary_signal"] = salary_signal

        site_signal = website_signal(payload.get("company_name", ""), payload.get("company_website_url"))
        if site_signal["reason"]:
            rule_bundle["risk"] += site_signal["risk"]
            extra_reasons.append(site_signal["reason"])
        extra_signals["domain_signal"] = site_signal["signal"]

        email_bundle = email_signal(payload.get("company_name"), payload.get("hr_email_id"))
        if email_bundle["reason"]:
            rule_bundle["risk"] += email_bundle["risk"]
            extra_reasons.append(email_bundle["reason"])
        extra_signals["email_signal"] = email_bundle["signal"]

        if payload.get("platform_source", "").lower() in {"whatsapp", "telegram", "unknown"}:
            rule_bundle["risk"] += 10
            extra_reasons.append("Opportunity came from an unverified channel, so additional verification is required.")

        return combine_signals("job", model_prob, self._top_terms(text), rule_bundle, extra_reasons, extra_signals)

    def analyze_message(self, payload: dict):
        text = build_unified_text("message", payload)
        model_prob, model_breakdown = self._predict_model_probability(text)
        rule_bundle = common_rule_signals("message", payload, text)
        return combine_signals("message", model_prob, self._top_terms(text), rule_bundle, extra_signals={"model_breakdown": model_breakdown})

    def analyze_email(self, payload: dict):
        text = build_unified_text("email", payload)
        model_prob, model_breakdown = self._predict_model_probability(text)
        rule_bundle = common_rule_signals("email", payload, text)
        extra_reasons = []
        extra_signals = {"model_breakdown": model_breakdown}
        sender = payload.get("sender_email")
        sender_domain = get_root_domain(extract_domain(sender)) if sender else ""
        if sender:
            email_bundle = email_signal(None, sender)
            if email_bundle["reason"]:
                rule_bundle["risk"] += email_bundle["risk"]
                extra_reasons.append(email_bundle["reason"])
            extra_signals["domain_signal"] = sender_domain
        if payload.get("subject") and any(word in payload["subject"].lower() for word in ["offer letter", "urgent", "selected"]):
            rule_bundle["risk"] += 10
            extra_reasons.append("Email subject contains pressure or guaranteed-selection language.")
        return combine_signals("email", model_prob, self._top_terms(text), rule_bundle, extra_reasons, extra_signals)

    def analyze_scholarship(self, payload: dict):
        text = build_unified_text("scholarship", payload)
        model_prob, model_breakdown = self._predict_model_probability(text)
        rule_bundle = common_rule_signals("scholarship", payload, text)
        if any(keyword in text for keyword in ["scholarship", "fellowship", "grant"]):
            pass
        return combine_signals("scholarship", model_prob, self._top_terms(text), rule_bundle, extra_signals={"model_breakdown": model_breakdown})

    def analyze_url(self, payload: dict):
        text = build_unified_text("url", payload)
        model_prob, model_breakdown = self._predict_model_probability(text)
        url_signals = url_rule_analysis(payload.get("url", ""))
        rule_bundle = {"risk": url_signals["risk"], "reasons": url_signals["reasons"], "phrases": [url_signals["domain"]]}
        return combine_signals("url", model_prob, self._top_terms(text), rule_bundle, extra_signals={"model_breakdown": model_breakdown, "domain_signal": url_signals["domain"]})

    def analyze_company(self, payload: dict):
        return company_trust(payload.get("company_name", ""), payload.get("website", ""))


engine = PlacementSafeEngine()
