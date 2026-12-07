from fastapi import FastAPI
from app.api.auth import router as auth_router

app = FastAPI(
    title="TASKMASTER API",
    description="Task Management and RAG Backend",
    version="1.0.0"
)

app.include_router(auth_router)


@app.get("/")
def home():
    return {"message": "Welcome to TASKMASTER API"}


@app.get("/health")
def health():
    return {"status": "Healthy"}