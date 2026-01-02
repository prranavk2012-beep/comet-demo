"""
Urgency classification API
Predicts urgency level for reported civic issues.
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import logging

from services.urgency_classifier import UrgencyClassifier

router = APIRouter()
logger = logging.getLogger(__name__)

# Initialize classifier (lazy loading)
classifier = None


def get_classifier():
    global classifier
    if classifier is None:
        classifier = UrgencyClassifier()
    return classifier


class UrgencyRequest(BaseModel):
    title: str
    description: str
    category: str
    location: Optional[dict] = None
    has_image: bool = False


class UrgencyResponse(BaseModel):
    urgency: str  # low, medium, high, critical
    confidence: float
    reasons: List[str]
    priority_score: float


@router.post("/predict", response_model=UrgencyResponse)
async def predict_urgency(request: UrgencyRequest):
    """
    Predict urgency level for a reported issue.
    
    Args:
        request: Issue details including title, description, and category
    
    Returns:
        UrgencyResponse with predicted urgency level, confidence, and reasons
    """
    try:
        clf = get_classifier()
        
        # Predict urgency
        result = clf.predict(
            title=request.title,
            description=request.description,
            category=request.category,
            location=request.location,
            has_image=request.has_image
        )
        
        return UrgencyResponse(**result)
        
    except Exception as e:
        logger.error(f"Error predicting urgency: {e}")
        raise HTTPException(status_code=500, detail="Failed to predict urgency")


@router.post("/batch")
async def batch_predict(requests: List[UrgencyRequest]):
    """
    Predict urgency for multiple issues at once.
    
    Args:
        requests: List of issue details
    
    Returns:
        List of urgency predictions
    """
    try:
        clf = get_classifier()
        results = []
        
        for req in requests:
            result = clf.predict(
                title=req.title,
                description=req.description,
                category=req.category,
                location=req.location,
                has_image=req.has_image
            )
            results.append(UrgencyResponse(**result))
        
        return {"predictions": results}
        
    except Exception as e:
        logger.error(f"Error in batch prediction: {e}")
        raise HTTPException(status_code=500, detail="Failed to predict urgencies")
