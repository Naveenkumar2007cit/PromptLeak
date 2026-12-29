# Deployment Guide

## Backend (FastAPI)
```bash
uvicorn src.promptleak.main:app --host 0.0.0.0 --port 8000
```

## Frontend (React + Vite)
```bash
cd frontend
npm install
npm run build
```

## Docker
```bash
docker build -t promptleak-api .
docker run -p 8000:8000 promptleak-api
```
