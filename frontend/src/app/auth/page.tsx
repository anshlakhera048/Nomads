"use client";

import UseLocationButton from "@/components/UseLocationButton";
import { login, register } from "@/lib/authApi";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";

const MapPicker = dynamic(() => import("@/components/MapPicker"), { ssr: false });

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [token, setToken] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
    city: "",
    latitude: "",
    longitude: "",
    interestType: "CULTURE",
    travelPreference: "SOLO",
  });
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const cityCoordinates: Record<string, { lat: number; lng: number }> = {
    "Bengaluru": { lat: 12.9716, lng: 77.5946 },
    "Mumbai": { lat: 19.0760, lng: 72.8777 },
    "Delhi": { lat: 28.6139, lng: 77.2090 },
    "Hyderabad": { lat: 17.3850, lng: 78.4867 },
    "Chennai": { lat: 13.0827, lng: 80.2707 },
    "Kolkata": { lat: 22.5726, lng: 88.3639 },
    "Pune": { lat: 18.5204, lng: 73.8567 },
    "Jaipur": { lat: 26.9124, lng: 75.7873 },
    "Goa": { lat: 15.2993, lng: 74.1240 },
    "Ahmedabad": { lat: 23.0225, lng: 72.5714 },
    "Kochi": { lat: 9.9312, lng: 76.2673 },
    "Chandigarh": { lat: 30.7333, lng: 76.7794 },
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === "city" && value in cityCoordinates) {
      const coords = cityCoordinates[value];
      setForm((prev) => ({ 
        ...prev, 
        [name]: value,
        latitude: String(coords.lat),
        longitude: String(coords.lng)
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async () => {
    setError(null);
    try {
      if (mode === "register") {
        const data = await register({
          name: form.name,
          email: form.email,
          phoneNumber: form.phoneNumber,
          password: form.password,
          city: form.city,
          latitude: Number(form.latitude),
          longitude: Number(form.longitude),
          interestType: form.interestType,
          travelPreference: form.travelPreference,
        });
        localStorage.setItem("nomad_token", data.token);
        setToken(data.token);
        // full navigation to home so the app reloads with auth state
        window.location.href = "/";
      } else {
        const data = await login({ email: form.email, password: form.password });
        localStorage.setItem("nomad_token", data.token);
        setToken(data.token);
        // full navigation to home so the app reloads with auth state
        window.location.href = "/";
      }
    } catch (err) {
      // try to read server message
      const message = (err as any)?.response?.data?.message || (err as any)?.message || "Auth failed";
      setError(String(message));
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden py-12">
      {/* Animated Background */}
      <div className="hero-bg-gradient"></div>
      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>
      <div className="hero-orb hero-orb-3"></div>
      
      <div className="section relative z-10 space-y-6">
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center gap-2">
            <span className="text-4xl">🌍</span>
            <h1 className="text-4xl sm:text-5xl font-bold">
              <span className="hero-gradient-text">Join Nomad</span>
            </h1>
          </div>
          <p className="text-lg opacity-80 max-w-md mx-auto">
            {mode === "login" ? "Welcome back! Sign in to continue your journey" : "Start your adventure with like-minded travelers"}
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card p-8 space-y-6 backdrop-blur-sm">
            {/* Mode Toggle */}
            <div className="flex gap-2 p-1 rounded-xl" style={{ backgroundColor: 'var(--color-border)' }}>
              <button 
                className={`flex-1 rounded-lg px-6 py-3 font-semibold transition-all ${
                  mode === "login" 
                    ? "shadow-sm" 
                    : ""
                }`}
                style={mode === "login" ? { backgroundColor: 'var(--color-bg)' } : { backgroundColor: 'transparent' }}
                onClick={() => setMode("login")}
              >
                🔐 Login
              </button>
              <button 
                className={`flex-1 rounded-lg px-6 py-3 font-semibold transition-all ${
                  mode === "register" 
                    ? "shadow-sm" 
                    : ""
                }`}
                style={mode === "register" ? { backgroundColor: 'var(--color-bg)' } : { backgroundColor: 'transparent' }}
                onClick={() => setMode("register")}
              >
                ✨ Register
              </button>
            </div>

            {/* Form Fields */}
            <div className="grid md:grid-cols-2 gap-4">
              {mode === "register" && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 opacity-80">Full Name</label>
                  <input 
                    name="name" 
                    value={form.name} 
                    onChange={handleChange} 
                    placeholder="John Doe" 
                    className="input w-full"
                  />
                </div>
              )}
              
              <div className={mode === "register" ? "" : "md:col-span-2"}>
                <label className="block text-sm font-medium mb-2 opacity-80">Email Address</label>
                <input 
                  name="email" 
                  value={form.email} 
                  onChange={handleChange} 
                  placeholder="you@example.com" 
                  className="input w-full"
                />
              </div>
              
              <div className={mode === "register" ? "" : "md:col-span-2"}>
                <label className="block text-sm font-medium mb-2 opacity-80">Password</label>
                <input 
                  name="password" 
                  type="password" 
                  value={form.password} 
                  onChange={handleChange} 
                  placeholder="••••••••" 
                  className="input w-full"
                />
              </div>
              
              {mode === "register" && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-80">City</label>
                    <select
                      name="city" 
                      value={form.city} 
                      onChange={handleChange} 
                      className="input w-full"
                      required
                    >
                      <option value="">Select your city</option>
                      <option value="Bengaluru">🌆 Bengaluru</option>
                      <option value="Mumbai">🌇 Mumbai</option>
                      <option value="Delhi">🏙️ Delhi</option>
                      <option value="Hyderabad">🏛️ Hyderabad</option>
                      <option value="Chennai">🌴 Chennai</option>
                      <option value="Kolkata">🌉 Kolkata</option>
                      <option value="Pune">🏞️ Pune</option>
                      <option value="Jaipur">🐘 Jaipur</option>
                      <option value="Goa">🏖️ Goa</option>
                      <option value="Ahmedabad">🏛️ Ahmedabad</option>
                      <option value="Kochi">⛵ Kochi</option>
                      <option value="Chandigarh">🌳 Chandigarh</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-80">Phone Number</label>
                    <input 
                      name="phoneNumber" 
                      value={form.phoneNumber} 
                      onChange={handleChange} 
                      placeholder="+91 98765 43210" 
                      className="input w-full"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-80">Interest Type</label>
                    <select 
                      name="interestType" 
                      value={form.interestType} 
                      onChange={handleChange} 
                      className="input w-full"
                    >
                      {["FOOD", "CULTURE", "NATURE", "ADVENTURE", "SHOPPING", "NIGHTLIFE", "RELAXATION"].map((item) => (
                        <option key={item} value={item}>
                          {item === "FOOD" && "🍜"} 
                          {item === "CULTURE" && "🎭"} 
                          {item === "NATURE" && "🌲"} 
                          {item === "ADVENTURE" && "⛰️"} 
                          {item === "SHOPPING" && "🛍️"} 
                          {item === "NIGHTLIFE" && "🌃"} 
                          {item === "RELAXATION" && "🧘"} 
                          {" " + item}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-80">Travel Preference</label>
                    <select 
                      name="travelPreference" 
                      value={form.travelPreference} 
                      onChange={handleChange} 
                      className="input w-full"
                    >
                      <option value="SOLO">🧑 Solo Traveler</option>
                      <option value="GROUP">👥 Group Traveler</option>
                    </select>
                  </div>
                </>
              )}
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col gap-4 pt-2">
              <button 
                className="btn-primary w-full text-lg py-4 hover:scale-[1.02] transition-transform" 
                onClick={handleSubmit}
              >
                {mode === "register" ? "🚀 Create Account" : "🔓 Sign In"}
              </button>
              
              {mode === "login" && (
                <a 
                  href="/auth/forgot-password" 
                  className="text-center text-sm font-medium hover:underline"
                  style={{ color: 'var(--color-brand)' }}
                >
                  Forgot your password?
                </a>
              )}
            </div>
            
            {/* Status Messages */}
            {token && (
              <div className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
                <p className="text-sm font-medium" style={{ color: 'rgb(34, 197, 94)' }}>✓ Authentication successful!</p>
              </div>
            )}
            {error && (
              <div className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                <p className="text-sm font-medium" style={{ color: 'rgb(239, 68, 68)' }}>⚠ {error}</p>
              </div>
            )}
          </div>
          
          {/* Additional Info */}
          {mode === "register" && (
            <p className="text-center text-sm opacity-60 mt-4">
              By registering, you agree to join a community of adventure seekers and weekend wanderers 🌟
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

