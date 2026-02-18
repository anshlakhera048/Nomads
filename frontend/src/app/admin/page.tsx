"use client";

import { useRouter } from "next/navigation";
import ProtectedPage from "@/components/ProtectedPage";

export default function AdminPage() {
  const router = useRouter();

  const adminCards = [
    {
      title: "Places Management",
      description: "Add, edit, and manage tourist attractions across cities",
      icon: "🏛️",
      color: "from-blue-500 to-cyan-500",
      route: "/admin/places",
      stats: "Manage all destinations"
    },
    {
      title: "Vehicles Management",
      description: "Manage transportation fleet and driver assignments",
      icon: "🚗",
      color: "from-purple-500 to-pink-500",
      route: "/admin/vehicles",
      stats: "Fleet & Drivers"
    },
    {
      title: "Weekend Plans",
      description: "Create and manage AI-curated weekend getaways",
      icon: "🎯",
      color: "from-green-500 to-emerald-500",
      route: "/admin/weekend-plans",
      stats: "Curated Experiences"
    }
  ];

  return (
    <ProtectedPage requiredRole="ADMIN">
      {/* Hero Section */}
      <div className="relative overflow-hidden py-16" style={{
        background: 'linear-gradient(135deg, rgba(79, 108, 255, 0.05) 0%, rgba(97, 194, 162, 0.05) 100%)'
      }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[var(--color-brand)] rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="section relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{
            background: 'var(--color-bg)',
            border: '2px solid var(--color-border)'
          }}>
            <span className="text-2xl">⚙️</span>
            <span className="font-semibold">Admin Dashboard</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold">
            <span style={{
              background: 'linear-gradient(135deg, var(--color-brand) 0%, #61c2a2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Control Center
            </span>
          </h1>
          <p className="text-xl opacity-80 max-w-2xl mx-auto">
            Manage places, vehicles, and curated experiences for the perfect travel platform
          </p>
        </div>
      </div>

      {/* Admin Cards Grid */}
      <div className="section py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {adminCards.map((card, idx) => (
            <button
              key={idx}
              onClick={() => router.push(card.route)}
              className="group relative overflow-hidden rounded-2xl p-8 text-left transition-all hover:scale-105 hover:shadow-2xl"
              style={{
                background: 'var(--color-bg)',
                border: '2px solid var(--color-border)'
              }}
            >
              {/* Gradient Background */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
                style={{
                  background: `linear-gradient(135deg, ${card.color.split(' ')[1].replace('to-', '')} 0%, ${card.color.split(' ')[2]} 100%)`
                }}
              />
              
              {/* Content */}
              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${card.color.split(' ')[1].replace('to-', '')} 0%, ${card.color.split(' ')[2]} 100%)`
                    }}
                  >
                    {card.icon}
                  </div>
                  <svg 
                    className="w-6 h-6 opacity-60 group-hover:opacity-100 transition-opacity" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                    {card.title}
                  </h3>
                  <p className="text-sm opacity-70 mb-3">
                    {card.description}
                  </p>
                  <div 
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: 'var(--color-border)',
                      color: 'var(--color-text)'
                    }}
                  >
                    {card.stats}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </ProtectedPage>
  );
}
