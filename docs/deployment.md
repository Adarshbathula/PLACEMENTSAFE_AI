# Deployment Guide

## Frontend → Vercel
1. Import `frontend/` as a Vercel project.
2. Set `VITE_API_URL=https://your-backend-domain/api/v1`.
3. Deploy.

## Backend → Render / Railway
1. Deploy `backend/` as a Python web service.
2. Start command:
   `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
3. Configure environment variables from `.env.example`.
4. Set `MONGODB_URI` to MongoDB Atlas connection string.
5. Set `ML_SERVICE_URL` to deployed ML service URL.

## ML Service → Render / Railway
1. Deploy `ml-service/` as a Python web service.
2. Start command:
   `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
3. On first boot, the sample model artifacts are auto-generated if missing.
4. For richer accuracy, mount Kaggle datasets and run custom training.

## MongoDB Atlas
1. Create a cluster.
2. Add DB user and network access.
3. Copy the URI to backend environment variables.

## Notes
- For production rate limiting, replace in-memory limiter with Redis-backed throttling.
- For password reset emails, connect an SMTP service or SendGrid.
- For BERT, install `requirements-bert.txt` and run `python -m app.bert_training`.
