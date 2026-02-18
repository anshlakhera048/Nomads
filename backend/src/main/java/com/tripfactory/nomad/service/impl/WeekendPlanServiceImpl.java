package com.tripfactory.nomad.service.impl;

import com.tripfactory.nomad.api.dto.WeekendPlanCreateRequest;
import com.tripfactory.nomad.api.dto.WeekendPlanResponse;
import com.tripfactory.nomad.domain.entity.User;
import com.tripfactory.nomad.domain.entity.WeekendPlan;
import com.tripfactory.nomad.domain.enums.InterestType;
import com.tripfactory.nomad.repository.UserRepository;
import com.tripfactory.nomad.repository.WeekendPlanRepository;
import com.tripfactory.nomad.service.AIService;
import com.tripfactory.nomad.service.WeekendPlanService;
import com.tripfactory.nomad.service.exception.BadRequestException;
import com.tripfactory.nomad.service.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class WeekendPlanServiceImpl implements WeekendPlanService {

    private final WeekendPlanRepository weekendPlanRepository;
    private final UserRepository userRepository;
    private final AIService aiService;

    @Override
    @Transactional
    public WeekendPlanResponse createPlan(WeekendPlanCreateRequest request) {
        WeekendPlan plan = new WeekendPlan();
        plan.setTitle(request.getTitle());
        plan.setStartDate(request.getStartDate());
        plan.setEndDate(request.getEndDate());
        plan.setCity(request.getCity());
        plan.setLatitude(request.getLatitude());
        plan.setLongitude(request.getLongitude());
        plan.setPrimaryInterest(request.getPrimaryInterest());
        plan.setMaxParticipants(request.getMaxParticipants());
        plan.setPricePerPerson(request.getPricePerPerson());
        plan.setCoverImageUrl(request.getCoverImageUrl());
        
        if (request.getGenerateWithAI()) {
            plan.setDescription(aiService.generateDescription(plan));
            plan.setItinerary(aiService.generateItinerary(plan));
            plan.setAiGenerated(true);
        } else {
            plan.setDescription(request.getDescription());
        }
        
        plan = weekendPlanRepository.save(plan);
        return mapToResponse(plan);
    }

    @Override
    public WeekendPlanResponse getPlanById(Long id) {
        WeekendPlan plan = weekendPlanRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Weekend plan not found"));
        return mapToResponse(plan);
    }

    @Override
    public List<WeekendPlanResponse> getAllUpcomingPlans() {
        List<WeekendPlan> plans = weekendPlanRepository.findByStartDateAfterOrderByStartDateAsc(LocalDate.now());
        return plans.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public List<WeekendPlanResponse> getRecommendedPlansForUser(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        List<WeekendPlan> plans = weekendPlanRepository.findByStartDateAfterOrderByStartDateAsc(LocalDate.now());
        plans = aiService.rankPlansForUser(user, plans);
        
        return plans.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public WeekendPlanResponse joinPlan(Long planId, Long userId) {
        WeekendPlan plan = weekendPlanRepository.findById(planId)
            .orElseThrow(() -> new ResourceNotFoundException("Weekend plan not found"));
        
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        if (!plan.canJoin()) {
            throw new BadRequestException("Cannot join this plan - either it's full or has already started");
        }
        
        // Check using database query instead of collection
        if (weekendPlanRepository.isUserParticipant(planId, userId)) {
            throw new BadRequestException("You have already joined this plan");
        }
        
        // Use the current field value and increment it
        plan.getParticipants().add(user);
        plan.setCurrentParticipants(plan.getCurrentParticipants() + 1);
        
        plan = weekendPlanRepository.save(plan);
        
        log.info("User {} joined weekend plan {}", userId, planId);
        return mapToResponse(plan);
    }

    @Override
    @Transactional
    public WeekendPlanResponse leavePlan(Long planId, Long userId) {
        WeekendPlan plan = weekendPlanRepository.findById(planId)
            .orElseThrow(() -> new ResourceNotFoundException("Weekend plan not found"));
        
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        // Check using database query instead of collection
        if (!weekendPlanRepository.isUserParticipant(planId, userId)) {
            throw new BadRequestException("You are not part of this plan");
        }
        
        // Use the current field value and decrement it
        plan.getParticipants().remove(user);
        plan.setCurrentParticipants(Math.max(0, plan.getCurrentParticipants() - 1));
        
        plan = weekendPlanRepository.save(plan);
        
        log.info("User {} left weekend plan {}", userId, planId);
        return mapToResponse(plan);
    }

    @Override
    public List<WeekendPlanResponse> getUserPlans(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        List<WeekendPlan> plans = weekendPlanRepository.findAll().stream()
            .filter(plan -> plan.getParticipants().contains(user))
            .collect(Collectors.toList());
        
        return plans.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void seedWeekendPlans() {
        log.info("Seeding weekend plans...");
        
        LocalDate nextFriday = LocalDate.now().plusDays((12 - LocalDate.now().getDayOfWeek().getValue()) % 7);
        
        String[][] plans = {
            {"Jaipur Heritage Weekend", "Jaipur", "26.9124", "75.7873", "CULTURE", "8999"},
            {"Rishikesh Adventure Escape", "Rishikesh", "30.0869", "78.2676", "ADVENTURE", "7499"},
            {"Goa Beach Vibes", "Goa", "15.2993", "74.1240", "NATURE", "12999"},
            {"Delhi Food Trail Weekend", "Delhi", "28.7041", "77.1025", "FOOD", "4999"},
            {"Manali Mountain Retreat", "Manali", "32.2396", "77.1887", "NATURE", "15999"},
            {"Udaipur Royal Experience", "Udaipur", "24.5854", "73.7125", "CULTURE", "11999"},
            {"Coorg Nature Escape", "Coorg", "12.3375", "75.8069", "NATURE", "9999"},
            {"Agra Heritage Tour", "Agra", "27.1767", "78.0081", "CULTURE", "6999"},
            {"Pune Culinary Journey", "Pune", "18.5204", "73.8567", "FOOD", "5499"},
            {"Shimla Hill Station Weekend", "Shimla", "31.1048", "77.1734", "ADVENTURE", "10999"}
        };
        
        for (int i = 0; i < plans.length; i++) {
            String[] planData = plans[i];
            LocalDate startDate = nextFriday.plusWeeks(i / 2);
            
            WeekendPlan plan = new WeekendPlan();
            plan.setTitle(planData[0]);
            plan.setCity(planData[1]);
            plan.setLatitude(Double.parseDouble(planData[2]));
            plan.setLongitude(Double.parseDouble(planData[3]));
            plan.setPrimaryInterest(InterestType.valueOf(planData[4]));
            plan.setPricePerPerson(Double.parseDouble(planData[5]));
            plan.setStartDate(startDate);
            plan.setEndDate(startDate.plusDays(2));
            plan.setMaxParticipants((i % 3 + 1) * 8); // 8, 16, or 24
            plan.setCurrentParticipants((int)(Math.random() * 5)); // 0-4 already joined
            plan.setFeatured(i < 3);
            plan.setDescription(aiService.generateDescription(plan));
            plan.setItinerary(aiService.generateItinerary(plan));
            plan.setAiGenerated(true);
            
            // Use local sample images based on city
            String[] cityImageMap = {
                "/palace.jpeg", "/lake.jpeg", "/fd.jpg.jpeg", "/del.jpeg", "/lake.jpeg",
                "/palace.jpeg", "/lal.jpeg", "/palace.jpeg", "/cprk.jpeg", "/lake.jpeg"
            };
            plan.setCoverImageUrl(cityImageMap[i]);
            
            weekendPlanRepository.save(plan);
        }
        
        log.info("Successfully seeded {} weekend plans", plans.length);
    }

    private WeekendPlanResponse mapToResponse(WeekendPlan plan) {
        WeekendPlanResponse response = new WeekendPlanResponse();
        response.setId(plan.getId());
        response.setTitle(plan.getTitle());
        response.setDescription(plan.getDescription());
        response.setStartDate(plan.getStartDate());
        response.setEndDate(plan.getEndDate());
        response.setCity(plan.getCity());
        response.setLatitude(plan.getLatitude());
        response.setLongitude(plan.getLongitude());
        response.setPrimaryInterest(plan.getPrimaryInterest());
        response.setMaxParticipants(plan.getMaxParticipants());
        response.setCurrentParticipants(plan.getCurrentParticipants());
        response.setAvailableSpots(plan.getAvailableSpots());
        response.setPricePerPerson(plan.getPricePerPerson());
        response.setCoverImageUrl(plan.getCoverImageUrl());
        response.setItinerary(plan.getItinerary());
        response.setFeatured(plan.getFeatured());
        response.setAiGenerated(plan.getAiGenerated());
        response.setAiScore(plan.getAiScore());
        response.setCanJoin(plan.canJoin());
        response.setIsFull(plan.isFull());
        return response;
    }
}
