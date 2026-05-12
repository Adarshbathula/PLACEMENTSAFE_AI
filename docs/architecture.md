# PlacementSafe AI Architecture

## High-Level Flow
1. User logs in via JWT auth.
2. React frontend sends scan payloads to FastAPI backend.
3. Backend validates input, enforces basic rate limits, and calls the ML microservice.
4. ML service performs:
   - text preprocessing
   - TF-IDF vectorization
   - Logistic Regression / Random Forest / Naive Bayes / optional XGBoost inference
   - rule-based signal enrichment
   - explainable AI reasoning
5. Backend stores the scan in MongoDB, returns the result, generates dashboard analytics, and can export PDF reports.
6. Bonus modules like community reporting, AI assistant, and Chrome extension reuse the same API ecosystem.

## Main Components
- **frontend/**: React + Vite + Tailwind + Framer Motion + Recharts
- **backend/**: FastAPI API gateway, JWT auth, MongoDB persistence, analytics, PDF report generation
- **ml-service/**: Independent FastAPI microservice for scam detection and trust scoring
- **extension/**: Chrome extension proof-of-concept for URL/job scanning

## Collections
- `users`
- `scans`
- `reports`
- `community_reports`

## Explainable AI Signals
- payment request keywords
- urgency language
- phishing terms
- free email provider detection
- domain mismatch detection
- suspicious TLDs
- salary anomaly intelligence
- model top terms
