from pathlib import Path
import json
import joblib
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, f1_score
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from .datasets import load_training_dataframe
from .features import clean_text

try:
    from xgboost import XGBClassifier
except Exception:  # pragma: no cover
    XGBClassifier = None


BASE_DIR = Path(__file__).resolve().parents[1]
ARTIFACTS_DIR = BASE_DIR / "artifacts"
ARTIFACT_PATH = ARTIFACTS_DIR / "placementsafe_model.joblib"
METRICS_PATH = ARTIFACTS_DIR / "metrics.json"


def _top_positive_tokens(model, feature_names, limit: int = 50):
    if not hasattr(model, "coef_"):
        return []
    coefs = model.coef_[0]
    ranked = np.argsort(coefs)[::-1][:limit]
    return [feature_names[idx] for idx in ranked]


def train_and_save_model():
    ARTIFACTS_DIR.mkdir(parents=True, exist_ok=True)
    df = load_training_dataframe()
    df["clean_text"] = df["text"].astype(str).map(clean_text)

    X_train, X_test, y_train, y_test = train_test_split(
        df["clean_text"], df["label"], test_size=0.2, random_state=42, stratify=df["label"]
    )

    vectorizer = TfidfVectorizer(ngram_range=(1, 2), max_features=5000, min_df=1)
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)

    models = {
        "logistic_regression": LogisticRegression(max_iter=1500, class_weight="balanced"),
        "naive_bayes": MultinomialNB(),
        "random_forest": RandomForestClassifier(n_estimators=200, random_state=42, class_weight="balanced"),
    }
    if XGBClassifier is not None:
        models["xgboost"] = XGBClassifier(
            n_estimators=250,
            max_depth=6,
            learning_rate=0.05,
            subsample=0.9,
            colsample_bytree=0.9,
            eval_metric="logloss",
            random_state=42,
        )

    fitted_models = {}
    metrics = {}
    dense_train = X_train_vec.toarray()
    dense_test = X_test_vec.toarray()

    for name, model in models.items():
        if name in {"random_forest", "xgboost"}:
            model.fit(dense_train, y_train)
            preds = model.predict(dense_test)
        else:
            model.fit(X_train_vec, y_train)
            preds = model.predict(X_test_vec)
        metrics[name] = {
            "accuracy": round(float(accuracy_score(y_test, preds)), 4),
            "f1": round(float(f1_score(y_test, preds)), 4),
            "report": classification_report(y_test, preds, output_dict=True),
        }
        fitted_models[name] = model

    best_model_name = max(metrics.keys(), key=lambda key: (metrics[key]["f1"], metrics[key]["accuracy"]))
    logistic = fitted_models["logistic_regression"]
    feature_names = vectorizer.get_feature_names_out().tolist()
    top_tokens = _top_positive_tokens(logistic, np.array(feature_names))

    artifact = {
        "vectorizer": vectorizer,
        "models": fitted_models,
        "metrics": metrics,
        "best_model": best_model_name,
        "top_positive_tokens": top_tokens,
        "feature_names": feature_names,
    }
    joblib.dump(artifact, ARTIFACT_PATH)
    with open(METRICS_PATH, "w", encoding="utf-8") as file:
        json.dump({"best_model": best_model_name, "metrics": metrics, "rows": len(df)}, file, indent=2)
    return artifact
