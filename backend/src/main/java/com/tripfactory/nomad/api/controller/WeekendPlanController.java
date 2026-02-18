package com.tripfactory.nomad.api.controller;

import com.tripfactory.nomad.api.dto.WeekendPlanCreateRequest;
import com.tripfactory.nomad.api.dto.WeekendPlanResponse;
import com.tripfactory.nomad.security.UserPrincipal;
import com.tripfactory.nomad.service.WeekendPlanService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/weekend-plans")
@RequiredArgsConstructor
public class WeekendPlanController {

    private final WeekendPlanService weekendPlanService;

    @GetMapping
    public ResponseEntity<List<WeekendPlanResponse>> getAllPlans() {
        return ResponseEntity.ok(weekendPlanService.getAllUpcomingPlans());
    }

    @GetMapping("/{id}")
    public ResponseEntity<WeekendPlanResponse> getPlanById(@PathVariable Long id) {
        return ResponseEntity.ok(weekendPlanService.getPlanById(id));
    }

    @GetMapping("/recommended")
    public ResponseEntity<List<WeekendPlanResponse>> getRecommendedPlans(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(weekendPlanService.getRecommendedPlansForUser(principal.getUser().getId()));
    }

    @GetMapping("/my-plans")
    public ResponseEntity<List<WeekendPlanResponse>> getMyPlans(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(weekendPlanService.getUserPlans(principal.getUser().getId()));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<WeekendPlanResponse> createPlan(@Valid @RequestBody WeekendPlanCreateRequest request) {
        return new ResponseEntity<>(weekendPlanService.createPlan(request), HttpStatus.CREATED);
    }

    @PostMapping("/{id}/join")
    public ResponseEntity<WeekendPlanResponse> joinPlan(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(weekendPlanService.joinPlan(id, principal.getUser().getId()));
    }

    @PostMapping("/{id}/leave")
    public ResponseEntity<WeekendPlanResponse> leavePlan(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(weekendPlanService.leavePlan(id, principal.getUser().getId()));
    }
}
