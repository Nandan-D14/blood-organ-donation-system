@echo off
echo Starting FastAPI Backend...
cd backend
uvicorn backend.app.main:app --reload
