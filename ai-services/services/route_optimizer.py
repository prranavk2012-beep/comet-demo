"""
Route Optimization Service
Uses nearest neighbor and TSP approximation for efficient route planning.
"""

import math
from typing import List, Dict, Optional
import heapq


class RouteOptimizer:
    """
    Optimizes routes for addressing multiple civic issues efficiently.
    """
    
    def __init__(self):
        pass
    
    def optimize(
        self,
        start_location: Dict,
        issues: List[Dict],
        max_hours: int = 8,
        vehicle_type: str = "car"
    ) -> Dict:
        """
        Generate an optimized route for addressing multiple issues.
        
        Args:
            start_location: Starting GPS coordinates {lat, lng}
            issues: List of issues with location and priority
            max_hours: Maximum working hours
            vehicle_type: Type of vehicle (affects speed)
        
        Returns:
            Optimized route with distance and time estimates
        """
        if not issues:
            return {
                'route': [],
                'total_distance': 0,
                'total_time': 0,
                'optimized_order': [],
                'summary': {'issues_visited': 0, 'issues_remaining': 0}
            }
        
        # Sort by priority and urgency (critical/high first)
        sorted_issues = sorted(
            issues,
            key=lambda x: self._priority_score(x['priority'], x['urgency']),
            reverse=True
        )
        
        # Apply nearest neighbor algorithm
        optimized_order = self._nearest_neighbor_tsp(
            start_location,
            sorted_issues,
            max_hours
        )
        
        # Calculate route details
        route = []
        total_distance = 0
        total_time = 0
        current_loc = start_location
        
        for issue_id in optimized_order:
            issue = next((i for i in issues if i['id'] == issue_id), None)
            if issue:
                # Calculate distance to issue
                distance = self._haversine_distance(
                    current_loc['lat'], current_loc['lng'],
                    issue['lat'], issue['lng']
                )
                
                # Add travel time
                travel_time = self._estimate_travel_time(distance, vehicle_type)
                
                # Add service time
                service_time = issue.get('estimated_time', 15)
                
                route.append(issue)
                total_distance += distance
                total_time += travel_time + service_time
                current_loc = {'lat': issue['lat'], 'lng': issue['lng']}
        
        return {
            'route': route,
            'total_distance': round(total_distance, 2),
            'total_time': total_time,
            'optimized_order': optimized_order,
            'summary': {
                'issues_visited': len(optimized_order),
                'issues_remaining': len(issues) - len(optimized_order),
                'time_remaining': max(0, (max_hours * 60) - total_time)
            }
        }
    
    def _nearest_neighbor_tsp(
        self,
        start: Dict,
        issues: List[Dict],
        max_hours: int
    ) -> List[str]:
        """
        Solve TSP using nearest neighbor heuristic with time constraints.
        """
        route = []
        remaining = issues.copy()
        current = start
        total_time = 0
        max_minutes = max_hours * 60
        
        while remaining:
            # Find nearest unvisited issue
            nearest = None
            nearest_distance = float('inf')
            
            for issue in remaining:
                distance = self._haversine_distance(
                    current['lat'], current['lng'],
                    issue['lat'], issue['lng']
                )
                if distance < nearest_distance:
                    nearest = issue
                    nearest_distance = distance
            
            if nearest:
                # Check if we have time
                travel_time = self._estimate_travel_time(nearest_distance)
                service_time = nearest.get('estimated_time', 15)
                
                if total_time + travel_time + service_time > max_minutes:
                    break
                
                route.append(nearest['id'])
                remaining.remove(nearest)
                current = {'lat': nearest['lat'], 'lng': nearest['lng']}
                total_time += travel_time + service_time
            else:
                break
        
        return route
    
    def find_nearest(
        self,
        current_location: Dict,
        issues: List[Dict],
        count: int = 5
    ) -> List[Dict]:
        """
        Find the nearest issues to a given location.
        """
        # Calculate distances
        for issue in issues:
            issue['distance'] = self._haversine_distance(
                current_location['lat'], current_location['lng'],
                issue['lat'], issue['lng']
            )
        
        # Sort by distance and return top N
        sorted_issues = sorted(issues, key=lambda x: x['distance'])
        return sorted_issues[:count]
    
    def _haversine_distance(
        self,
        lat1: float,
        lng1: float,
        lat2: float,
        lng2: float
    ) -> float:
        """
        Calculate distance between two points using Haversine formula.
        Returns distance in kilometers.
        """
        # Convert to radians
        lat1, lng1, lat2, lng2 = map(math.radians, [lat1, lng1, lat2, lng2])
        
        # Haversine formula
        dlat = lat2 - lat1
        dlng = lng2 - lng1
        a = (math.sin(dlat / 2) ** 2 +
             math.cos(lat1) * math.cos(lat2) * math.sin(dlng / 2) ** 2)
        c = 2 * math.asin(math.sqrt(a))
        
        # Earth's radius in kilometers
        r = 6371
        
        return c * r
    
    def _estimate_travel_time(
        self,
        distance_km: float,
        vehicle_type: str = "car"
    ) -> int:
        """
        Estimate travel time in minutes based on distance and vehicle type.
        """
        # Average speeds in km/h
        speeds = {
            'car': 30,
            'truck': 25,
            'walk': 5,
        }
        
        speed = speeds.get(vehicle_type, 30)
        time_hours = distance_km / speed
        time_minutes = time_hours * 60
        
        # Add buffer for traffic
        return int(time_minutes * 1.2)
    
    def _priority_score(self, priority: str, urgency: str) -> int:
        """
        Calculate combined priority score.
        """
        priority_values = {
            'low': 1,
            'normal': 2,
            'high': 3,
            'urgent': 4
        }
        
        urgency_values = {
            'low': 1,
            'medium': 2,
            'high': 3,
            'critical': 4
        }
        
        return priority_values.get(priority, 2) + urgency_values.get(urgency, 2)
