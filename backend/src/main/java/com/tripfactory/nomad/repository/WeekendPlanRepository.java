package com.tripfactory.nomad.repository;

import com.tripfactory.nomad.domain.entity.WeekendPlan;
import com.tripfactory.nomad.domain.enums.InterestType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface WeekendPlanRepository extends JpaRepository<WeekendPlan, Long> {

    List<WeekendPlan> findByStartDateAfterOrderByStartDateAsc(LocalDate date);

    List<WeekendPlan> findByPrimaryInterestAndStartDateAfter(InterestType interest, LocalDate date);

    List<WeekendPlan> findByCityAndStartDateAfter(String city, LocalDate date);

    List<WeekendPlan> findByFeaturedTrueAndStartDateAfter(LocalDate date);

    @Query("SELECT w FROM WeekendPlan w WHERE w.currentParticipants < w.maxParticipants AND w.startDate > :date ORDER BY w.startDate ASC")
    List<WeekendPlan> findAvailablePlans(LocalDate date);

    @Query("SELECT w FROM WeekendPlan w WHERE w.startDate BETWEEN :start AND :end ORDER BY w.aiScore DESC, w.startDate ASC")
    List<WeekendPlan> findUpcomingPlansRanked(LocalDate start, LocalDate end);
    
    @Query("SELECT COUNT(p) FROM WeekendPlan w JOIN w.participants p WHERE w.id = :planId")
    int countParticipants(Long planId);
    
    @Query("SELECT CASE WHEN COUNT(p) > 0 THEN true ELSE false END FROM WeekendPlan w JOIN w.participants p WHERE w.id = :planId AND p.id = :userId")
    boolean isUserParticipant(Long planId, Long userId);
}
