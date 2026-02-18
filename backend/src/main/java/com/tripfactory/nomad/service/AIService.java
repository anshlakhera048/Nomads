package com.tripfactory.nomad.service;

import com.tripfactory.nomad.domain.entity.User;
import com.tripfactory.nomad.domain.entity.WeekendPlan;

import java.util.List;

public interface AIService {
    
    /**
     * Rank weekend plans for a specific user based on their interests and preferences
     */
    List<WeekendPlan> rankPlansForUser(User user, List<WeekendPlan> plans);
    
    /**
     * Generate an AI-powered itinerary for a weekend plan
     */
    String generateItinerary(WeekendPlan plan);
    
    /**
     * Generate an engaging description for a weekend plan
     */
    String generateDescription(WeekendPlan plan);
    
    /**
     * Get AI score (0-100) for how well a plan matches a user
     */
    int calculateMatchScore(User user, WeekendPlan plan);
    
    /**
     * Generate a complete weekend plan with AI
     */
    WeekendPlan generateCompletePlan(String city, String theme, int days);
}
