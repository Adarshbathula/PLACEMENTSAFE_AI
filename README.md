# PlacementSafe AI

**Tagline:** Protecting Students from Fake Jobs, Internship Scams & Placement Fraud

PlacementSafe AI is a complete full-stack AI project that helps students and freshers detect:
- fake jobs
- fake internships
- phishing placement drives
- fake HR emails
- WhatsApp/Telegram job scams
- scholarship/fellowship fraud
- suspicious URLs and resume upload pages
- unrealistic salary offers

It is designed as a **final year level production-ready project** with strong resume value.

---

## Core Features

### Main Modules
1. **Job / Internship Scam Detection**
2. **WhatsApp / Telegram Scam Checker**
3. **Email HR Scam Detector**
4. **Company Trust Analyzer**
5. **Salary Anomaly Detection**
6. **Scholarship / Fellowship Scam Detector**
7. **Explainable AI Output**
8. **User Dashboard**
9. **History Tracking**
10. **PDF Report Generation**

### Bonus Features
- Voice assistant for job description input
- Chrome extension scaffold for browser URL scanning
- URL scanner / resume phishing detector support
- Community scam reports
- AI chatbot assistant for scan explanations
- Multi-language support: English, Hindi, Telugu

---

## Tech Stack

### Frontend
- React.js + Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Responsive dark UI

### Backend
- FastAPI
- JWT authentication
- MongoDB + Motor
- PDF generation with ReportLab

### ML Service
- FastAPI microservice
- scikit-learn
- TF-IDF vectorization
- Logistic Regression
- Random Forest
- Naive Bayes
- Optional XGBoost
- Optional BERT training module

### Deployment
- Frontend → Vercel
- Backend → Render / Railway
- ML Service → Render / Railway
- Database → MongoDB Atlas

---

## Folder Structure

```bash
PlacementSafe AI/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── i18n/
│   │   └── pages/
├── backend/
│   ├── app/
│   │   ├── core/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── utils/
├── ml-service/
│   ├── app/
│   ├── data/
│   └── artifacts/
├── extension/
├── docs/
└── docker-compose.yml
```

---

## Architecture

```text
React Frontend
    ↓
FastAPI Backend
    ├── JWT Auth
    ├── MongoDB Storage
    ├── Dashboard Analytics
    ├── Report Generation
    └── ML Service Client
            ↓
        FastAPI ML Service
            ├── Text Preprocessing
            ├── TF-IDF Vectorization
            ├── Model Ensemble
            ├── Salary / Domain Rules
            └── Explainable AI Output
```

Detailed architecture: [`docs/architecture.md`](docs/architecture.md)

---

## Database Schema

### `users`
```json
{
  "_id": "ObjectId",
  "name": "string",
  "email": "string",
  "password_hash": "string",
  "language": "en | hi | te",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### `scans`
```json
{
  "_id": "ObjectId",
  "user_id": "string",
  "scan_type": "job | message | email | company | scholarship | url",
  "input_data": {},
  "result": {
    "scam_probability": 87.0,
    "trust_score": 13,
    "prediction": "Scam",
    "confidence_score": 91.0,
    "reasons": [],
    "suspicious_phrases": [],
    "top_model_terms": [],
    "recommendations": [],
    "module": "job",
    "raw_signals": {}
  },
  "created_at": "datetime",
  "saved_report": true
}
```

### `reports`
```json
{
  "_id": "ObjectId",
  "scan_id": "string",
  "user_id": "string",
  "title": "string",
  "created_at": "datetime"
}
```

### `community_reports`
```json
{
  "_id": "ObjectId",
  "title": "string",
  "description": "string",
  "scam_type": "string",
  "source": "string",
  "reporter_name": "string",
  "user_id": "string",
  "created_at": "datetime"
}
```

---

## Real AI / ML Implementation

This project does **not** hardcode predictions.

### NLP Pipeline
- text normalization
- token cleanup
- stopword removal
- TF-IDF vectorization
- n-gram features

### Trained Models
- Logistic Regression
- Random Forest
- Naive Bayes
- Optional XGBoost

### Extra Intelligence
- payment keyword detection
- urgency and phishing language detection
- salary anomaly detection
- free email provider detection
- official-domain mismatch checks
- suspicious TLD detection
- company trust rules

### Explainable AI Output
Every result includes:
- scam probability score
- trust score
- prediction label
- confidence score
- reasons
- suspicious phrases
- top model terms
- next-step recommendations

### Optional Advanced Model
- `ml-service/app/bert_training.py`
- install `ml-service/requirements-bert.txt`
- fine-tune DistilBERT or another transformer on richer datasets

---

## Sample Datasets Included

In `ml-service/data/`:
- `sample_fake_jobs.csv`
- `sample_scam_messages.csv`
- `salary_benchmarks.json`
- `company_whitelist.json`

For better results, replace or extend with:
- Kaggle Fake Job Posting Dataset
- real LinkedIn / career portal samples
- internship scam message samples
- scholarship scam examples

---

## Backend APIs

### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/forgot-password`
- `POST /api/v1/auth/reset-password`
- `GET /api/v1/auth/me`
- `PUT /api/v1/auth/profile`

### Scans
- `POST /api/v1/scans/job`
- `POST /api/v1/scans/message`
- `POST /api/v1/scans/email`
- `POST /api/v1/scans/scholarship`
- `POST /api/v1/scans/url`
- `GET /api/v1/scans/history`
- `GET /api/v1/scans/history/{scan_id}`
- `DELETE /api/v1/scans/history/{scan_id}`
- `POST /api/v1/scans/assistant/chat`

### Company Analyzer
- `POST /api/v1/company/analyze`

### Dashboard
- `GET /api/v1/dashboard/summary`

### Reports
- `POST /api/v1/reports/{scan_id}/save`
- `GET /api/v1/reports/{scan_id}/pdf`
- `GET /api/v1/reports`

### Community
- `POST /api/v1/community/report`
- `GET /api/v1/community/reports`

Examples: [`docs/api-examples.md`](docs/api-examples.md)

---

## Frontend Pages

- Landing Page
- Login
- Register
- Forgot Password
- Dashboard
- Job Scanner
- WhatsApp Scanner
- Email Scanner
- Company Analyzer
- Scholarship Scanner
- URL Scanner
- Reports & History
- Settings
- Profile
- Community Reports
- AI Chat Assistant

---

## Local Setup

## 1) Clone and configure env files

### Frontend
```bash
cd frontend
cp .env.example .env
```

### Backend
```bash
cd backend
cp .env.example .env
```

### ML Service
```bash
cd ml-service
cp .env.example .env
```

## 2) Start MongoDB
Use local MongoDB or MongoDB Atlas.

## 3) Run ML Service
```bash
cd ml-service
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

## 4) Run Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## 5) Run Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`
Backend docs: `http://localhost:8000/docs`
ML service: `http://localhost:8001/docs`

---

## Docker Setup

```bash
docker-compose up --build
```

---

## Deployment Guide

See: [`docs/deployment.md`](docs/deployment.md)

---

## Security Features

- JWT authentication
- password hashing with bcrypt
- protected routes
- input validation with Pydantic
- API-level rate limiting (in-memory starter implementation)
- backend/ML service separation
- secure PDF report generation

> For production scaling, replace in-memory rate limiting with Redis-backed throttling and wire forgot-password flow to email delivery.

---

## Testing Assets

- `backend/tests/sample_scan_payloads.json`
- `docs/api-examples.md`

Use the provided demo payloads to test genuine vs scam predictions.

---

## Resume / Viva / Placement Talking Points

You can present this project as:
- a real-world cyber-safety platform for students
- a full-stack AI microservices system
- a secure SaaS-style application with analytics
- an explainable AI project with social impact
- a portfolio-ready deployment project using React, FastAPI, MongoDB, and ML

Key resume highlights:
- built full-stack platform with React + FastAPI + MongoDB
- implemented NLP-based fraud detection using TF-IDF and ensemble models
- added explainable AI, PDF reports, analytics dashboard, and JWT auth
- deployed components for frontend, backend, and ML microservice

---

## Future Improvements

- use larger real datasets from Kaggle and career portals
- add OCR for screenshot upload in email scanner
- add SHAP-based explanation visualizations
- use Redis for caching and throttling
- add admin moderation for community reports
- integrate live reputation APIs / Safe Browsing / domain intelligence
- fine-tune transformer models on multi-lingual scam corpora

---

## Project Outcome

PlacementSafe AI is a strong **final year major project**, **hackathon demo**, **resume project**, and **GitHub portfolio build** because it combines:
- social impact
- AI/ML
- full-stack development
- security
- analytics
- explainable outputs
- deployment readiness

#   P L A C E M E N T S A F E _ A I  
 