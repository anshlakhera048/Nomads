package com.tripfactory.nomad.service.impl;

import com.tripfactory.nomad.domain.entity.User;
import com.tripfactory.nomad.domain.entity.WeekendPlan;
import com.tripfactory.nomad.domain.enums.InterestType;
import com.tripfactory.nomad.domain.enums.TravelPreference;
import com.tripfactory.nomad.service.AIService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Slf4j
public class AIServiceImpl implements AIService {

    @Value("${nomad.ai.enabled:false}")
    private boolean aiEnabled;

    @Override
    public List<WeekendPlan> rankPlansForUser(User user, List<WeekendPlan> plans) {
        return plans.stream()
            .peek(plan -> {
                int score = calculateMatchScore(user, plan);
                plan.setAiScore(score);
            })
            .sorted(Comparator.comparingInt(WeekendPlan::getAiScore).reversed()
                .thenComparing(WeekendPlan::getStartDate))
            .collect(Collectors.toList());
    }

    @Override
    public int calculateMatchScore(User user, WeekendPlan plan) {
        int score = 50; // Base score

        // Primary interest match (40 points)
        if (user.getInterestType() != null && user.getInterestType() == plan.getPrimaryInterest()) {
            score += 40;
        }

        // City proximity (20 points)
        if (user.getCity() != null && user.getCity().equalsIgnoreCase(plan.getCity())) {
            score += 20;
        } else if (user.getLatitude() != null && plan.getLatitude() != null) {
            double distance = calculateDistance(
                user.getLatitude(), user.getLongitude(),
                plan.getLatitude(), plan.getLongitude()
            );
            if (distance < 100) score += 15;
            else if (distance < 300) score += 10;
            else if (distance < 500) score += 5;
        }

        // Travel preference alignment (15 points)
        if (user.getTravelPreference() != null) {
            if (user.getTravelPreference() == TravelPreference.GROUP && plan.getMaxParticipants() > 5) {
                score += 15;
            } else if (user.getTravelPreference() == TravelPreference.SOLO && plan.getMaxParticipants() <= 5) {
                score += 15;
            }
        }

        // Availability bonus (10 points)
        if (plan.canJoin()) {
            score += 10;
        }

        // Featured plans bonus (5 points)
        if (plan.getFeatured()) {
            score += 5;
        }

        // Price consideration (10 points)
        if (plan.getPricePerPerson() < 5000) {
            score += 10;
        } else if (plan.getPricePerPerson() < 10000) {
            score += 5;
        }

        return Math.min(100, Math.max(0, score));
    }

    @Override
    public String generateItinerary(WeekendPlan plan) {
        if (aiEnabled) {
            return generateAIItinerary(plan);
        }
        return generateRuleBasedItinerary(plan);
    }

    @Override
    public String generateDescription(WeekendPlan plan) {
        if (aiEnabled) {
            return generateAIDescription(plan);
        }
        return generateRuleBasedDescription(plan);
    }

    @Override
    public WeekendPlan generateCompletePlan(String city, String theme, int days) {
        WeekendPlan plan = new WeekendPlan();
        plan.setCity(city);
        plan.setTitle(theme + " Weekend in " + city);
        plan.setStartDate(LocalDate.now().plusDays(7));
        plan.setEndDate(plan.getStartDate().plusDays(days - 1));
        plan.setDescription(generateRuleBasedDescription(plan));
        plan.setItinerary(generateRuleBasedItinerary(plan));
        plan.setAiGenerated(true);
        return plan;
    }

    // Rule-based fallback methods
    private String generateRuleBasedItinerary(WeekendPlan plan) {
        StringBuilder itinerary = new StringBuilder();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("EEEE, MMM dd");
        
        itinerary.append("[\n");
        
        LocalDate current = plan.getStartDate();
        int dayNum = 1;
        
        while (!current.isAfter(plan.getEndDate())) {
            itinerary.append("  {\n");
            itinerary.append("    \"day\": ").append(dayNum).append(",\n");
            itinerary.append("    \"date\": \"").append(current.format(formatter)).append("\",\n");
            itinerary.append("    \"activities\": [\n");
            
            switch (plan.getPrimaryInterest()) {
                case ADVENTURE:
                    itinerary.append("      {\"time\": \"7:00 AM\", \"activity\": \"Morning Trek\", \"description\": \"Start the day with an energizing hike\"},\n");
                    itinerary.append("      {\"time\": \"12:00 PM\", \"activity\": \"Local Lunch\", \"description\": \"Enjoy authentic local cuisine\"},\n");
                    itinerary.append("      {\"time\": \"3:00 PM\", \"activity\": \"Adventure Activity\", \"description\": \"Thrilling outdoor experience\"},\n");
                    itinerary.append("      {\"time\": \"7:00 PM\", \"activity\": \"Campfire Dinner\", \"description\": \"Relax under the stars\"}\n");
                    break;
                    
                case CULTURE:
                    itinerary.append("      {\"time\": \"9:00 AM\", \"activity\": \"Heritage Walk\", \"description\": \"Explore historical landmarks\"},\n");
                    itinerary.append("      {\"time\": \"12:30 PM\", \"activity\": \"Traditional Lunch\", \"description\": \"Savor regional delicacies\"},\n");
                    itinerary.append("      {\"time\": \"3:00 PM\", \"activity\": \"Museum Visit\", \"description\": \"Immerse in local art and history\"},\n");
                    itinerary.append("      {\"time\": \"6:30 PM\", \"activity\": \"Cultural Show\", \"description\": \"Experience traditional performances\"}\n");
                    break;
                    
                case NATURE:
                    itinerary.append("      {\"time\": \"6:00 AM\", \"activity\": \"Nature Walk\", \"description\": \"Bird watching and scenic views\"},\n");
                    itinerary.append("      {\"time\": \"10:00 AM\", \"activity\": \"Picnic Breakfast\", \"description\": \"Outdoor meal in nature\"},\n");
                    itinerary.append("      {\"time\": \"2:00 PM\", \"activity\": \"Eco Tour\", \"description\": \"Explore local flora and fauna\"},\n");
                    itinerary.append("      {\"time\": \"6:00 PM\", \"activity\": \"Sunset Viewing\", \"description\": \"Capture golden hour moments\"}\n");
                    break;
                    
                case FOOD:
                    itinerary.append("      {\"time\": \"9:00 AM\", \"activity\": \"Breakfast Crawl\", \"description\": \"Sample local breakfast specialties\"},\n");
                    itinerary.append("      {\"time\": \"12:00 PM\", \"activity\": \"Cooking Class\", \"description\": \"Learn to cook regional dishes\"},\n");
                    itinerary.append("      {\"time\": \"4:00 PM\", \"activity\": \"Street Food Tour\", \"description\": \"Discover hidden food gems\"},\n");
                    itinerary.append("      {\"time\": \"8:00 PM\", \"activity\": \"Fine Dining\", \"description\": \"Experience gourmet local cuisine\"}\n");
                    break;
                    
                default:
                    itinerary.append("      {\"time\": \"9:00 AM\", \"activity\": \"Morning Exploration\", \"description\": \"Discover the city\"},\n");
                    itinerary.append("      {\"time\": \"1:00 PM\", \"activity\": \"Lunch Break\", \"description\": \"Local restaurant experience\"},\n");
                    itinerary.append("      {\"time\": \"4:00 PM\", \"activity\": \"Afternoon Activity\", \"description\": \"Enjoy local attractions\"},\n");
                    itinerary.append("      {\"time\": \"7:00 PM\", \"activity\": \"Dinner & Leisure\", \"description\": \"Relax and unwind\"}\n");
            }
            
            itinerary.append("    ]\n");
            itinerary.append("  }");
            
            if (!current.isEqual(plan.getEndDate())) {
                itinerary.append(",");
            }
            itinerary.append("\n");
            
            current = current.plusDays(1);
            dayNum++;
        }
        
        itinerary.append("]");
        return itinerary.toString();
    }

    private String generateRuleBasedDescription(WeekendPlan plan) {
        String interest = plan.getPrimaryInterest() != null ? plan.getPrimaryInterest().name().toLowerCase() : "exciting";
        String city = plan.getCity() != null ? plan.getCity() : "a beautiful destination";
        
        return String.format(
            "Join us for an unforgettable %s-focused weekend in %s! " +
            "This carefully curated experience brings together like-minded travelers for " +
            "authentic local experiences, memorable moments, and new friendships. " +
            "Perfect for those seeking adventure and connection. Limited spots available!",
            interest, city
        );
    }

    private String generateAIItinerary(WeekendPlan plan) {
        // TODO: Integrate with OpenAI API
        log.info("AI itinerary generation requested but not yet implemented");
        return generateRuleBasedItinerary(plan);
    }

    private String generateAIDescription(WeekendPlan plan) {
        // TODO: Integrate with OpenAI API
        log.info("AI description generation requested but not yet implemented");
        return generateRuleBasedDescription(plan);
    }

    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371; // Radius of the earth in km
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}
