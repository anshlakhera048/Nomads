package com.tripfactory.nomad.api.dto;

import com.tripfactory.nomad.domain.enums.InterestType;
import lombok.Data;

import java.time.LocalDate;

@Data
public class WeekendPlanResponse {
    private Long id;
    private String title;
    private String description;
    private LocalDate startDate;
    private LocalDate endDate;
    private String city;
    private Double latitude;
    private Double longitude;
    private InterestType primaryInterest;
    private Integer maxParticipants;
    private Integer currentParticipants;
    private Integer availableSpots;
    private Double pricePerPerson;
    private String coverImageUrl;
    private String itinerary;
    private Boolean featured;
    private Boolean aiGenerated;
    private Integer aiScore;
    private Boolean canJoin;
    private Boolean isFull;
}
