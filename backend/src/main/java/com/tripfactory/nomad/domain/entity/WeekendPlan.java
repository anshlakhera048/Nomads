package com.tripfactory.nomad.domain.entity;

import com.tripfactory.nomad.domain.enums.InterestType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "weekend_plans")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class WeekendPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(length = 2000)
    private String description;

    @Column(nullable = false)
    private LocalDate startDate;

    @Column(nullable = false)
    private LocalDate endDate;

    @Column(nullable = false)
    private String city;

    private Double latitude;
    private Double longitude;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private InterestType primaryInterest;

    @Column(nullable = false)
    private Integer maxParticipants = 10;

    @Column(nullable = false)
    private Integer currentParticipants = 0;

    @Column(nullable = false)
    private Double pricePerPerson;

    private String coverImageUrl;

    @Column(length = 3000)
    private String itinerary; // JSON string of day-by-day activities

    @Column(nullable = false)
    private Boolean featured = false;

    @Column(nullable = false)
    private Boolean aiGenerated = false;

    @Column(nullable = false)
    private Integer aiScore = 0; // 0-100 for ranking

    @ManyToMany
    @JoinTable(
        name = "weekend_plan_participants",
        joinColumns = @JoinColumn(name = "weekend_plan_id"),
        inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    private List<User> participants = new ArrayList<>();

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(nullable = false)
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    // Helper methods
    public boolean isFull() {
        return currentParticipants >= maxParticipants;
    }

    public boolean canJoin() {
        return !isFull() && startDate.isAfter(LocalDate.now());
    }

    public int getAvailableSpots() {
        return Math.max(0, maxParticipants - currentParticipants);
    }
}
