"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedPage from "@/components/ProtectedPage";
import { getAllWeekendPlans, createWeekendPlan } from "@/lib/weekendPlanApi";
import axios from "axios";

export default function AdminWeekendPlansPage() {
  const router = useRouter();
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    city: "",
    primaryInterest: "ADVENTURE",
    maxParticipants: 8,
    pricePerPerson: 5000,
    featured: false,
    generateAI: true
  });

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      setLoading(true);
      const data = await getAllWeekendPlans();
      setPlans(data);
    } catch (err: any) {
      setError("Failed to load weekend plans");
    } finally {
      setLoading(false);
    }
  };

  const handleSeedData = async () => {
    if (!confirm("This will create 10 demo weekend plans. Continue?")) return;
    
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      
      const token = localStorage.getItem("token");
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/admin/seed-weekend-plans`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setSuccess("✅ Seeded 10 weekend plans successfully!");
      await loadPlans();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to seed data");
    } finally {
      setLoading(false);
    }
  };

  const handleResetDemo = async () => {
    if (!confirm("⚠️ This will DELETE ALL WEEKEND PLANS and reseed! Continue?")) return;
    
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      
      const token = localStorage.getItem("token");
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/admin/reset-demo-data`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setSuccess("✅ Demo data reset successfully!");
      await loadPlans();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to reset data");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setCreating(true);
      setError("");
      setSuccess("");
      
      const payload = {
        ...form,
        maxParticipants: Number(form.maxParticipants),
        pricePerPerson: Number(form.pricePerPerson)
      };
      
      await createWeekendPlan(payload);
      
      setSuccess("✅ Weekend plan created successfully!");
      setShowForm(false);
      setForm({
        title: "",
        description: "",
        startDate: "",
        endDate: "",
        city: "",
        primaryInterest: "ADVENTURE",
        maxParticipants: 8,
        pricePerPerson: 5000,
        featured: false,
        generateAI: true
      });
      
      await loadPlans();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create weekend plan");
    } finally {
      setCreating(false);
    }
  };

  const handleDeletePlan = async (planId: number) => {
    if (!confirm("Are you sure you want to delete this plan?")) return;
    
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/weekend-plans/${planId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setSuccess("Plan deleted successfully");
      await loadPlans();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete plan");
    }
  };

  return (
    <ProtectedPage requiredRole="ADMIN">
      <div className="min-h-screen py-12">
        <div className="section max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Weekend Plans Manager</h1>
              <p className="opacity-60">Create and manage AI-curated weekend getaways</p>
            </div>
            <div className="flex gap-3">
              <button
                className="btn-primary"
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? '✕ Cancel' : '+ New Weekend Plan'}
              </button>
            </div>
          </div>

          {/* Alerts */}
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-500 bg-opacity-10 text-red-500">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-6 p-4 rounded-lg bg-green-500 bg-opacity-10 text-green-500">
              {success}
            </div>
          )}

          {/* Create Form */}
          {showForm && (
            <div className="card p-6 mb-8">
              <h2 className="text-xl font-bold mb-6">Create New Weekend Plan</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Title *</label>
                    <input
                      type="text"
                      className="input w-full"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="Jaipur Heritage Weekend"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">City *</label>
                    <input
                      type="text"
                      className="input w-full"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Jaipur"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Start Date *</label>
                    <input
                      type="date"
                      className="input w-full"
                      value={form.startDate}
                      onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">End Date *</label>
                    <input
                      type="date"
                      className="input w-full"
                      value={form.endDate}
                      onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Primary Interest *</label>
                    <select
                      className="input w-full"
                      value={form.primaryInterest}
                      onChange={(e) => setForm({ ...form, primaryInterest: e.target.value })}
                    >
                      <option value="ADVENTURE">Adventure</option>
                      <option value="CULTURE">Culture</option>
                      <option value="FOOD">Food</option>
                      <option value="NATURE">Nature</option>
                      <option value="NIGHTLIFE">Nightlife</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Max Participants *</label>
                    <input
                      type="number"
                      className="input w-full"
                      value={form.maxParticipants}
                      onChange={(e) => setForm({ ...form, maxParticipants: Number(e.target.value) })}
                      min="4"
                      max="20"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Price Per Person (₹) *</label>
                    <input
                      type="number"
                      className="input w-full"
                      value={form.pricePerPerson}
                      onChange={(e) => setForm({ ...form, pricePerPerson: Number(e.target.value) })}
                      min="1000"
                      step="100"
                      required
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">Featured</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.generateAI}
                        onChange={(e) => setForm({ ...form, generateAI: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">🤖 Generate with AI</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Description {form.generateAI && '(AI will generate)'}
                  </label>
                  <textarea
                    className="input w-full h-24 resize-none"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder={form.generateAI ? "AI will generate description based on title and interest" : "Enter description..."}
                    disabled={form.generateAI}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="btn-primary px-8"
                    disabled={creating}
                  >
                    {creating ? 'Creating...' : '✓ Create Weekend Plan'}
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Plans List */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">All Weekend Plans ({plans.length})</h2>
              {loading && <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[var(--color-brand)]"></div>}
            </div>

            {plans.length === 0 ? (
              <div className="text-center py-12 opacity-60">
                <div className="text-4xl mb-4">📭</div>
                <div>No weekend plans yet. Create one or seed demo data!</div>
              </div>
            ) : (
              <div className="space-y-4">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className="p-4 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-brand)] transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="text-2xl">
                            {plan.primaryInterest === 'ADVENTURE' && '🏔️'}
                            {plan.primaryInterest === 'CULTURE' && '🏛️'}
                            {plan.primaryInterest === 'FOOD' && '🍜'}
                            {plan.primaryInterest === 'NATURE' && '🌿'}
                            {plan.primaryInterest === 'NIGHTLIFE' && '🎉'}
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">{plan.title}</h3>
                            <div className="flex items-center gap-2 text-sm opacity-60">
                              <span>📍 {plan.city}</span>
                              <span>•</span>
                              <span>{plan.primaryInterest}</span>
                              {plan.featured && <span className="badge bg-yellow-500 text-white text-xs ml-2">⭐ Featured</span>}
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-4 gap-4 mt-3 text-sm">
                          <div>
                            <span className="opacity-60">Dates: </span>
                            <span className="font-semibold">
                              {new Date(plan.startDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                              {' - '}
                              {new Date(plan.endDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                          <div>
                            <span className="opacity-60">Participants: </span>
                            <span className="font-semibold">{plan.currentParticipants} / {plan.maxParticipants}</span>
                          </div>
                          <div>
                            <span className="opacity-60">Price: </span>
                            <span className="font-semibold" style={{ color: 'var(--color-brand)' }}>
                              ₹{plan.pricePerPerson?.toLocaleString()}
                            </span>
                          </div>
                          <div>
                            <span className="opacity-60">ID: </span>
                            <span className="font-mono text-xs">{plan.id}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          className="btn-outline btn-sm"
                          onClick={() => router.push(`/weekend-plans/${plan.id}`)}
                        >
                          👁 View
                        </button>
                        <button
                          className="btn-outline btn-sm text-red-500 border-red-500 hover:bg-red-500 hover:text-white"
                          onClick={() => handleDeletePlan(plan.id)}
                        >
                          🗑 Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedPage>
  );
}
