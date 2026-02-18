"use client";

import { useState, useEffect } from "react";
import { createPlace, deletePlace, listPlaces } from "@/lib/adminApi";
import ProtectedPage from "@/components/ProtectedPage";
import { useRouter } from "next/navigation";

export default function PlacesManagement() {
  const router = useRouter();
  const [places, setPlaces] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [placeForm, setPlaceForm] = useState({
    name: "",
    city: "",
    latitude: "",
    longitude: "",
    category: "FOOD",
    rating: "",
    description: "",
    imageUrl: "",
    openingHours: "",
  });

  useEffect(() => {
    loadPlaces();
  }, []);

  async function loadPlaces() {
    try {
      const data = await listPlaces();
      setPlaces(data);
      setError("");
    } catch (err: any) {
      setError(err.message || "Failed to load places");
    }
  }

  function handlePlaceChange(e: any) {
    setPlaceForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleCreatePlace() {
    try {
      await createPlace({
        ...placeForm,
        latitude: parseFloat(placeForm.latitude),
        longitude: parseFloat(placeForm.longitude),
        rating: parseFloat(placeForm.rating),
      });
      setPlaceForm({
        name: "",
        city: "",
        latitude: "",
        longitude: "",
        category: "FOOD",
        rating: "",
        description: "",
        imageUrl: "",
        openingHours: "",
      });
      await loadPlaces();
      setError("");
    } catch (err: any) {
      setError(err.message || "Failed to create place");
    }
  }

  async function handleDeletePlace(id: number) {
    try {
      await deletePlace(id);
      await loadPlaces();
      setError("");
    } catch (err: any) {
      setError(err.message || "Failed to delete place");
    }
  }

  return (
    <ProtectedPage requiredRole="ADMIN">
      <div className="min-h-screen py-12">
        <div className="section max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">🏛️ Places Management</h1>
              <p className="opacity-60">Add, edit, and manage tourist attractions across cities</p>
            </div>
            <button
              onClick={() => router.push("/admin")}
              className="btn-outline"
            >
              ← Back to Dashboard
            </button>
          </div>
          {/* Alerts */}
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-500 bg-opacity-10 text-red-500">
              {error}
            </div>
          )}

          {/* Create Place Form */}
          <div className="card p-6 mb-8">
            <h2 className="text-xl font-bold mb-6">Create New Place</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Place Name *</label>
                <input
                  name="name"
                  value={placeForm.name}
                  onChange={handlePlaceChange}
                  placeholder="e.g., Cubbon Park"
                  className="input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">City *</label>
                <input
                  name="city"
                  value={placeForm.city}
                  onChange={handlePlaceChange}
                  placeholder="e.g., Bengaluru"
                  className="input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Latitude *</label>
                <input
                  name="latitude"
                  value={placeForm.latitude}
                  onChange={handlePlaceChange}
                  placeholder="e.g., 12.9716"
                  className="input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Longitude *</label>
                <input
                  name="longitude"
                  value={placeForm.longitude}
                  onChange={handlePlaceChange}
                  placeholder="e.g., 77.5946"
                  className="input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Category *</label>
                <select
                  name="category"
                  value={placeForm.category}
                  onChange={handlePlaceChange}
                  className="input w-full"
                >
                  {["FOOD", "CULTURE", "NATURE", "ADVENTURE", "SHOPPING", "NIGHTLIFE", "RELAXATION"].map(
                    (item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Rating *</label>
                <input
                  name="rating"
                  value={placeForm.rating}
                  onChange={handlePlaceChange}
                  placeholder="e.g., 4.5"
                  className="input w-full"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  name="description"
                  value={placeForm.description}
                  onChange={handlePlaceChange}
                  placeholder="Brief description of the place..."
                  className="input w-full"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Image URL</label>
                <input
                  name="imageUrl"
                  value={placeForm.imageUrl}
                  onChange={handlePlaceChange}
                  placeholder="https://..."
                  className="input w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Opening Hours</label>
                <input
                  name="openingHours"
                  value={placeForm.openingHours}
                  onChange={handlePlaceChange}
                  placeholder="e.g., 9 AM - 6 PM"
                  className="input w-full"
                />
              </div>
            </div>

            <button
              className="btn-primary mt-4"
              onClick={handleCreatePlace}
            >
              + Create Place
            </button>
          </div>

          {/* Places List */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-6">All Places ({places.length})</h2>
            <div className="grid gap-4">
              {places.length === 0 ? (
                <div className="text-center py-12 opacity-60">
                  <p className="text-lg">No places yet. Create your first place above!</p>
                </div>
              ) : (
                places.map((place) => (
                  <div
                    key={place.id}
                    className="card p-4 flex items-center justify-between"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-lg">{place.name}</h3>
                        <span className="badge">
                          {place.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm opacity-70">
                        <span className="flex items-center gap-1">
                          <span>📍</span>
                          {place.city}
                        </span>
                        <span className="flex items-center gap-1">
                          <span>⭐</span>
                          {place.rating}
                        </span>
                        {place.openingHours && (
                          <span className="flex items-center gap-1">
                            <span>🕒</span>
                            {place.openingHours}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      className="btn-outline text-red-500 hover:bg-red-500 hover:bg-opacity-10"
                      onClick={() => handleDeletePlace(place.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedPage>
  );
}
