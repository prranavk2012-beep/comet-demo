"""
Urgency Classification Service
Uses rule-based and ML techniques to classify issue urgency.
"""

import re
from typing import List, Dict, Optional


class UrgencyClassifier:
    """
    Classifies civic issues by urgency level based on various factors.
    """
    
    # Keyword dictionaries for urgency classification
    CRITICAL_KEYWORDS = [
        'emergency', 'dangerous', 'hazard', 'life threatening', 'fire', 'flood',
        'collapse', 'broken', 'exposed wire', 'gas leak', 'immediate',
        'severe', 'blocked road', 'no water', 'no power', 'critical'
    ]
    
    HIGH_KEYWORDS = [
        'danger', 'unsafe', 'large', 'major', 'significant', 'urgent',
        'blocked', 'inaccessible', 'heavy traffic', 'broken', 'damaged',
        'sinkhole', 'fallen', 'collapsed', 'leaking', 'spilled'
    ]
    
    MEDIUM_KEYWORDS = [
        'pothole', 'trash', 'debris', 'broken light', 'graffiti',
        'overgrown', 'damaged', 'cracked', 'uneven', 'missing'
    ]
    
    # Category-specific urgency weights
    CATEGORY_URGENCY = {
        'water-issues': 0.9,  # High urgency
        'street-lights': 0.6,  # Medium urgency
        'traffic-signs': 0.8,  # High urgency
        'potholes': 0.7,  # Medium-high urgency
        'trash-waste': 0.5,  # Medium urgency
        'graffiti-vandalism': 0.3,  # Lower urgency
        'parks-recreation': 0.3,  # Lower urgency
        'sidewalks': 0.6,  # Medium urgency
        'public-transit': 0.7,  # Medium-high urgency
        'noise-complaints': 0.4,  # Low-medium urgency
    }
    
    def predict(
        self,
        title: str,
        description: str,
        category: str,
        location: Optional[Dict] = None,
        has_image: bool = False
    ) -> Dict:
        """
        Predict urgency level for an issue.
        
        Args:
            title: Issue title
            description: Issue description
            category: Issue category
            location: Location data (optional)
            has_image: Whether issue has photo evidence
        
        Returns:
            Dictionary with urgency, confidence, reasons, and priority score
        """
        # Combine text for analysis
        text = f"{title} {description}".lower()
        
        # Calculate scores
        keyword_score = self._calculate_keyword_score(text)
        category_score = self.CATEGORY_URGENCY.get(category, 0.5)
        image_bonus = 0.1 if has_image else 0
        
        # Combine scores
        total_score = (keyword_score * 0.5) + (category_score * 0.4) + image_bonus
        
        # Determine urgency level
        urgency, confidence = self._score_to_urgency(total_score, text)
        
        # Generate reasons
        reasons = self._generate_reasons(text, category, has_image)
        
        # Calculate priority score (0-100)
        priority_score = int(total_score * 100)
        
        return {
            'urgency': urgency,
            'confidence': confidence,
            'reasons': reasons,
            'priority_score': priority_score
        }
    
    def _calculate_keyword_score(self, text: str) -> float:
        """Calculate urgency score based on keyword presence."""
        score = 0.0
        
        # Check for critical keywords
        for keyword in self.CRITICAL_KEYWORDS:
            if keyword in text:
                score += 0.3
                break
        
        # Check for high urgency keywords
        high_count = sum(1 for kw in self.HIGH_KEYWORDS if kw in text)
        if high_count > 0:
            score += min(0.25 * high_count, 0.25)
        
        # Check for medium urgency keywords
        medium_count = sum(1 for kw in self.MEDIUM_KEYWORDS if kw in text)
        if medium_count > 0:
            score += min(0.1 * medium_count, 0.15)
        
        # Check for urgency indicators (all caps, exclamation marks)
        if text.count('!') >= 3:
            score += 0.1
        if re.search(r'\b[A-Z]{3,}\b', text):
            score += 0.05
        
        return min(score, 1.0)
    
    def _score_to_urgency(self, score: float, text: str) -> tuple:
        """Convert score to urgency level with confidence."""
        if score >= 0.75:
            return 'critical', 0.9
        elif score >= 0.55:
            return 'high', 0.85
        elif score >= 0.35:
            return 'medium', 0.8
        else:
            return 'low', 0.75
    
    def _generate_reasons(
        self,
        text: str,
        category: str,
        has_image: bool
    ) -> List[str]:
        """Generate list of reasons for urgency classification."""
        reasons = []
        
        # Check for specific reasons
        if any(kw in text for kw in self.CRITICAL_KEYWORDS):
            reasons.append('Contains safety-critical keywords')
        
        if any(kw in text for kw in self.HIGH_KEYWORDS):
            reasons.append('Describes significant damage or hazard')
        
        if any(kw in text for kw in self.MEDIUM_KEYWORDS):
            reasons.append('Indicates maintenance need')
        
        # Category-based reasons
        if category in ['water-issues', 'traffic-signs']:
            reasons.append('High-priority infrastructure issue')
        
        # Image-based reasons
        if has_image:
            reasons.append('Includes photo documentation')
        
        if not reasons:
            reasons.append('Standard maintenance request')
        
        return reasons
