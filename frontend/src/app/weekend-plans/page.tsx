"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllWeekendPlans, getRecommendedPlans, WeekendPlan } from "@/lib/weekendPlanApi";
import { fetchMe } from "@/lib/authApi";
import Header from "@/components/Header";

export default function WeekendPlansPage() {
  const router = useRouter();
  const [plans, setPlans] = useState<WeekendPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [userLoggedIn, setUserLoggedIn] = useState(false);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      // Check if user is logged in
      try {
        await fetchMe();
        setUserLoggedIn(true);
        // Get AI-recommended plans
        const recommended = await getRecommendedPlans();
        setPlans(recommended);
      } catch {
        // Not logged in, show all plans
        const all = await getAllWeekendPlans();
        setPlans(all);
      }
    } catch (error) {
      console.error("Failed to load plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const getInterestEmoji = (interest: string) => {
    const emojiMap: { [key: string]: string } = {
      ADVENTURE: "🏔️",
      CULTURE: "🏛️",
      NATURE: "🌿",
      FOOD: "🍽️",
      NIGHTLIFE: "🌃",
    };
    return emojiMap[interest] || "✨";
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="section py-20 text-center">
          <div className="animate-spin w-12 h-12 border-4 border-[var(--color-brand)] border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 opacity-70">Loading weekend plans...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="section py-12 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 animate-slide-up">
          <h1 className="text-5xl font-bold">
            {userLoggedIn ? "✨ Plans Picked For You" : "Weekend Adventures Await"}
          </h1>
          <p className="text-xl opacity-70 max-w-2xl mx-auto">
            {userLoggedIn
              ? "AI-powered recommendations based on your interests"
              : "Join curated weekend experiences with fellow travelers"}
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className="card group hover:scale-105 transition-transform cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => router.push(`/weekend-plans/${plan.id}`)}
            >
              {/* Image */}
              <div className="relative h-48 rounded-t-2xl overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500">
                {plan.coverImageUrl && (
                  <img
                    src={plan.coverImageUrl}
                    alt={plan.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                  />
                )}
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {plan.featured && (
                    <span className="badge bg-yellow-500 text-white">⭐ Featured</span>
                  )}
                  {plan.aiGenerated && userLoggedIn && (
                    <span className="badge bg-purple-500 text-white">✨ AI Match: {plan.aiScore}%</span>
                  )}
                </div>

                {/* Spots Remaining */}
                <div className="absolute bottom-3 right-3">
                  <span className={`badge ${plan.availableSpots < 3 ? 'bg-red-500' : 'bg-green-500'} text-white`}>
                    {plan.availableSpots} spots left
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm opacity-70">
                  <span>{getInterestEmoji(plan.primaryInterest)}</span>
                  <span>{plan.primaryInterest}</span>
                  <span>•</span>
                  <span>📍 {plan.city}</span>
                </div>

                <h3 className="text-2xl font-bold group-hover:text-[var(--color-brand)] transition-colors">
                  {plan.title}
                </h3>

                <p className="text-sm opacity-70 line-clamp-2">{plan.description}</p>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)]">
                  <div>
                    <div className="text-sm opacity-70">
                      {formatDate(plan.startDate)} - {formatDate(plan.endDate)}
                    </div>
                    <div className="text-lg font-bold mt-1">
                      ₹{plan.pricePerPerson.toLocaleString()}
                      <span className="text-sm opacity-70 font-normal">/person</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm opacity-70">{plan.currentParticipants} joined</div>
                    {plan.isFull ? (
                      <span className="text-red-500 text-sm font-semibold">Full</span>
                    ) : (
                      <button className="btn-primary text-sm mt-2">
                        Join Now →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {plans.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🌅</div>
            <h2 className="text-2xl font-bold mb-2">No weekend plans yet</h2>
            <p className="opacity-70">Check back soon for amazing adventures!</p>
          </div>
        )}
      </div>
    </>
  );
}
