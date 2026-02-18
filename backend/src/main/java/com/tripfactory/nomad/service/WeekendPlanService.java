package com.tripfactory.nomad.service;

import com.tripfactory.nomad.api.dto.WeekendPlanCreateRequest;
import com.tripfactory.nomad.api.dto.WeekendPlanResponse;
import com.tripfactory.nomad.domain.entity.User;

import java.util.List;

public interface WeekendPlanService {
    
    WeekendPlanResponse createPlan(WeekendPlanCreateRequest request);
    
    WeekendPlanResponse getPlanById(Long id);
    
    List<WeekendPlanResponse> getAllUpcomingPlans();
    
    List<WeekendPlanResponse> getRecommendedPlansForUser(Long userId);
    
    WeekendPlanResponse joinPlan(Long planId, Long userId);
    
    WeekendPlanResponse leavePlan(Long planId, Long userId);
    
    List<WeekendPlanResponse> getUserPlans(Long userId);
    
    void seedWeekendPlans();
}
