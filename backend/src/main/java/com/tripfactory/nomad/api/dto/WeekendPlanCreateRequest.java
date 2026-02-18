package com.tripfactory.nomad.api.dto;

import com.tripfactory.nomad.domain.enums.InterestType;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class WeekendPlanCreateRequest {
    @NotNull
    private String title;
    
    private String description;
    
    @NotNull
    private LocalDate startDate;
    
    @NotNull
    private LocalDate endDate;
    
    @NotNull
    private String city;
    
    private Double latitude;
    private Double longitude;
    
    @NotNull
    private InterestType primaryInterest;
    
    private Integer maxParticipants = 10;
    private Double pricePerPerson = 0.0;
    private String coverImageUrl;
    private Boolean generateWithAI = false;
}
