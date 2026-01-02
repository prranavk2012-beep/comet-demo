"""
CleanTrack AI Service
Provides ML-based urgency classification and route planning for civic issues.
"""

from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv

from api.routes import urgency, routes

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="CleanTrack AI Service",
    description="ML services for urgency classification and route optimization",
    version="1.0.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(urgency.router, prefix="/api/urgency", tags=["Urgency Classification"])
app.include_router(routes.router, prefix="/api/routes", tags=["Route Planning"])


@app.get("/")
async def root():
    return {
        "service": "CleanTrack AI Service",
        "version": "1.0.0",
        "status": "healthy"
    }


@app.get("/health")
async def health_check():
    return {"status": "ok"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app:app",
        host="0.0.0.0",
        port=int(os.getenv("AI_SERVICE_PORT", 5000)),
        reload=True
    )
