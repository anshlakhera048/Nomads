"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { getWeekendPlan, joinWeekendPlan, leaveWeekendPlan } from "@/lib/weekendPlanApi";
import { fetchMe } from "@/lib/authApi";

export default function WeekendPlanDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const planId = params?.id as string;

  useEffect(() => {
    loadData();
  }, [planId]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [userData, planData] = await Promise.all([
        fetchMe().catch(() => null),
        getWeekendPlan(Number(planId))
      ]);
      setUser(userData);
      setPlan(planData);
    } catch (err: any) {
      setError(err.message || "Failed to load weekend plan");
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    if (!user) {
      router.push('/auth');
      return;
    }

    try {
      setJoining(true);
      setError("");
      await joinWeekendPlan(Number(planId));
      await loadData(); // Reload to get updated participant count
      
      // Success! Show success message and redirect to My Trips
      setSuccessMessage("✅ Successfully joined! Redirecting to My Trips...");
      setTimeout(() => {
        router.push('/trips');
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to join plan");
    } finally {
      setJoining(false);
    }
  };

  const handleLeave = async () => {
    try {
      setJoining(true);
      setError("");
      await leaveWeekendPlan(Number(planId));
      await loadData(); // Reload to get updated participant count
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to leave plan");
    } finally {
      setJoining(false);
    }
  };

  const isParticipant = user && plan?.participants?.some((p: any) => p.id === user.id);
  const isFull = plan?.currentParticipants >= plan?.maxParticipants;
  const daysUntil = plan ? Math.ceil((new Date(plan.startDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-brand)] mx-auto mb-4"></div>
          <div>Loading weekend plan...</div>
        </div>
      </div>
    );
  }

  if (error && !plan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">❌</div>
          <div className="text-xl font-bold mb-2">Plan Not Found</div>
          <div className="opacity-60 mb-4">{error}</div>
          <button className="btn-primary" onClick={() => router.push('/weekend-plans')}>
            Browse All Plans
          </button>
        </div>
      </div>
    );
  }

  const itinerary = plan?.itinerary ? JSON.parse(plan.itinerary) : null;

  return (
    <div className="min-h-screen py-12">
      <div className="section max-w-6xl mx-auto">
        {/* Header */}
        <button 
          className="mb-6 text-sm flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
          onClick={() => router.push('/weekend-plans')}
        >
          ← Back to Plans
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title Card */}
            <div className="card p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-5xl">
                      {plan.primaryInterest === 'ADVENTURE' && '🏔️'}
                      {plan.primaryInterest === 'CULTURE' && '🏛️'}
                      {plan.primaryInterest === 'FOOD' && '🍜'}
                      {plan.primaryInterest === 'NATURE' && '🌿'}
                      {plan.primaryInterest === 'NIGHTLIFE' && '🎉'}
                    </div>
                    <div>
                      <h1 className="text-3xl font-bold">{plan.title}</h1>
                      <div className="flex items-center gap-2 mt-1 text-sm opacity-60">
                        <span>📍 {plan.city}</span>
                        <span>•</span>
                        <span className="badge">{plan.primaryInterest}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {plan.featured && (
                  <span className="badge bg-yellow-500 text-white">⭐ Featured</span>
                )}
              </div>

              <p className="text-lg leading-relaxed opacity-80">{plan.description}</p>
            </div>

            {/* Trip Details */}
            <div className="card p-6">
              <h2 className="text-xl font-bold mb-4">Trip Details</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-lg" style={{ background: 'rgba(79, 108, 255, 0.05)' }}>
                  <div className="text-2xl">📅</div>
                  <div>
                    <div className="text-xs opacity-60 uppercase">Dates</div>
                    <div className="font-bold">
                      {new Date(plan.startDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                      {' - '}
                      {new Date(plan.endDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-lg" style={{ background: 'rgba(97, 194, 162, 0.05)' }}>
                  <div className="text-2xl">👥</div>
                  <div>
                    <div className="text-xs opacity-60 uppercase">Group Size</div>
                    <div className="font-bold">{plan.currentParticipants} / {plan.maxParticipants} spots filled</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-lg" style={{ background: 'rgba(255, 107, 107, 0.05)' }}>
                  <div className="text-2xl">⏰</div>
                  <div>
                    <div className="text-xs opacity-60 uppercase">Countdown</div>
                    <div className="font-bold">
                      {daysUntil > 0 ? `${daysUntil} days to go` : daysUntil === 0 ? 'Starting today!' : 'Completed'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-lg" style={{ background: 'rgba(255, 193, 7, 0.05)' }}>
                  <div className="text-2xl">💰</div>
                  <div>
                    <div className="text-xs opacity-60 uppercase">Price</div>
                    <div className="font-bold text-2xl" style={{ color: 'var(--color-brand)' }}>
                      ₹{plan.pricePerPerson?.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Itinerary */}
            {itinerary && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">📋 Day-by-Day Itinerary</h2>
                <div className="space-y-4">
                  {itinerary.days?.map((day: any, idx: number) => (
                    <div key={idx} className="border-l-4 border-[var(--color-brand)] pl-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="font-bold text-lg">Day {day.day}</div>
                        {day.theme && (
                          <span className="badge text-xs">{day.theme}</span>
                        )}
                      </div>
                      <div className="space-y-2 text-sm opacity-80">
                        {day.activities?.map((activity: string, actIdx: number) => (
                          <div key={actIdx} className="flex items-start gap-2">
                            <span className="opacity-60">•</span>
                            <span>{activity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Group Members */}
            {plan.participants && plan.participants.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">👥 Group Members ({plan.participants.length})</h2>
                <div className="flex flex-wrap gap-4">
                  {plan.participants.map((participant: any) => (
                    <div key={participant.id} className="flex items-center gap-3 p-3 rounded-lg border border-[var(--color-border)]">
                      <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center" style={{ border: '2px solid var(--color-brand)' }}>
                        <img
                          src={participant.profilePhotoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(participant.email)}&background=4f6cff&color=fff&rounded=true&size=40`}
                          alt={participant.email}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div>
                        <div className="font-semibold">{participant.email.split('@')[0]}</div>
                        {participant.city && (
                          <div className="text-xs opacity-60">from {participant.city}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action Card */}
            <div className="card p-6">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold mb-2" style={{ color: 'var(--color-brand)' }}>
                  ₹{plan.pricePerPerson?.toLocaleString()}
                </div>
                <div className="text-sm opacity-60">per person</div>
              </div>

              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500 bg-opacity-10 text-red-500 text-sm">
                  {error}
                </div>
              )}

              {successMessage && (
                <div className="mb-4 p-3 rounded-lg bg-green-500 bg-opacity-10 text-green-500 text-sm font-semibold animate-fade-in">
                  {successMessage}
                </div>
              )}

              {isParticipant ? (
                <div className="space-y-3">
                  <div className="p-4 rounded-lg text-center" style={{ background: 'rgba(97, 194, 162, 0.1)', color: '#61c2a2' }}>
                    <div className="font-bold mb-1">✅ You're In!</div>
                    <div className="text-xs opacity-80">You've joined this weekend plan</div>
                  </div>
                  <button 
                    className="btn-outline w-full"
                    onClick={handleLeave}
                    disabled={joining}
                  >
                    {joining ? 'Leaving...' : 'Leave Group'}
                  </button>
                </div>
              ) : (
                <button 
                  className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={handleJoin}
                  disabled={joining || isFull || daysUntil < 0}
                >
                  {joining ? 'Joining...' : isFull ? '🔒 Group Full' : daysUntil < 0 ? 'Trip Completed' : '🎉 Join This Trip'}
                </button>
              )}

              {!user && (
                <div className="mt-3 text-xs text-center opacity-60">
                  <a href="/auth" className="underline">Sign in</a> to join this weekend plan
                </div>
              )}
            </div>

            {/* Info Card */}
            <div className="card p-6">
              <h3 className="font-bold mb-4">What's Included</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-xl">🏨</span>
                  <span>Accommodation</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">🚗</span>
                  <span>Transportation</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">🍽️</span>
                  <span>Meals (as per itinerary)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">🎟️</span>
                  <span>Activity Passes</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">🤖</span>
                  <span>AI-Matched Group</span>
                </div>
              </div>
            </div>

            {user && plan.aiScore && (
              <div className="card p-6" style={{ background: 'linear-gradient(135deg, rgba(79, 108, 255, 0.1) 0%, rgba(97, 194, 162, 0.1) 100%)' }}>
                <div className="text-center">
                  <div className="text-5xl mb-2">🤖</div>
                  <div className="text-3xl font-bold mb-1" style={{ color: 'var(--color-brand)' }}>
                    {plan.aiScore}% Match
                  </div>
                  <div className="text-sm opacity-70">
                    This trip is highly compatible with your interests and travel preferences!
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
