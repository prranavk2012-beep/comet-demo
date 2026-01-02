"""
Route planning API
Optimizes routes for addressing multiple civic issues.
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import logging

from services.route_optimizer import RouteOptimizer

router = APIRouter()
logger = logging.getLogger(__name__)


class IssueLocation(BaseModel):
    id: str
    lat: float
    lng: float
    priority: str  # low, normal, high, urgent
    urgency: str  # low, medium, high, critical
    estimated_time: int  # minutes to address


class RouteRequest(BaseModel):
    start_location: dict  # {lat, lng}
    issues: List[IssueLocation]
    max_hours: Optional[int] = 8  # Maximum working hours
    vehicle_type: Optional[str] = "car"  # car, truck, etc.


class RouteResponse(BaseModel):
    route: List[IssueLocation]
    total_distance: float  # in km
    total_time: int  # in minutes
    optimized_order: List[str]  # list of issue IDs
    summary: dict


@router.post("/optimize", response_model=RouteResponse)
async def optimize_route(request: RouteRequest):
    """
    Generate an optimized route for addressing multiple issues.
    
    Args:
        request: Starting location and list of issues with priorities
    
    Returns:
        Optimized route with total distance and time estimates
    """
    try:
        optimizer = RouteOptimizer()
        
        result = optimizer.optimize(
            start_location=request.start_location,
            issues=request.issues,
            max_hours=request.max_hours,
            vehicle_type=request.vehicle_type
        )
        
        return RouteResponse(**result)
        
    except Exception as e:
        logger.error(f"Error optimizing route: {e}")
        raise HTTPException(status_code=500, detail="Failed to optimize route")


@router.post("/nearest")
async def find_nearest_issues(
    current_location: dict,
    issues: List[IssueLocation],
    count: int = 5
):
    """
    Find the nearest issues to a given location.
    
    Args:
        current_location: Current GPS coordinates {lat, lng}
        issues: List of all issues
        count: Number of nearest issues to return
    
    Returns:
        List of nearest issues sorted by distance
    """
    try:
        optimizer = RouteOptimizer()
        
        nearest = optimizer.find_nearest(
            current_location=current_location,
            issues=issues,
            count=count
        )
        
        return {"nearest_issues": nearest}
        
    except Exception as e:
        logger.error(f"Error finding nearest issues: {e}")
        raise HTTPException(status_code=500, detail="Failed to find nearest issues")
