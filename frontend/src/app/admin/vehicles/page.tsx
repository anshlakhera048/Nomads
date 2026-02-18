"use client";

import { useState, useEffect } from "react";
import { createVehicle, deleteVehicle, listVehicles } from "@/lib/adminApi";
import ProtectedPage from "@/components/ProtectedPage";
import { useRouter } from "next/navigation";

export default function VehiclesManagement() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [vehicleForm, setVehicleForm] = useState({
    vehicleType: "CAB",
    capacity: "",
    driverName: "",
    vehicleNumber: "",
    availabilityStatus: "AVAILABLE",
  });

  useEffect(() => {
    loadVehicles();
  }, []);

  async function loadVehicles() {
    try {
      const data = await listVehicles();
      setVehicles(data);
      setError("");
    } catch (err: any) {
      setError(err.message || "Failed to load vehicles");
    }
  }

  function handleVehicleChange(e: any) {
    setVehicleForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleCreateVehicle() {
    try {
      await createVehicle({
        ...vehicleForm,
        capacity: parseInt(vehicleForm.capacity),
      });
      setVehicleForm({
        vehicleType: "CAB",
        capacity: "",
        driverName: "",
        vehicleNumber: "",
        availabilityStatus: "AVAILABLE",
      });
      await loadVehicles();
      setError("");
    } catch (err: any) {
      setError(err.message || "Failed to create vehicle");
    }
  }

  async function handleDeleteVehicle(id: number) {
    try {
      await deleteVehicle(id);
      await loadVehicles();
      setError("");
    } catch (err: any) {
      setError(err.message || "Failed to delete vehicle");
    }
  }

  const vehicleTypeEmoji: any = {
    CAB: "🚕",
    MINI_BUS: "🚐",
    BUS: "🚌",
  };

  const statusColors: any = {
    AVAILABLE: "bg-green-100 text-green-700 border-green-200",
    ASSIGNED: "bg-blue-100 text-blue-700 border-blue-200",
    UNAVAILABLE: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <ProtectedPage requiredRole="ADMIN">
      <div className="min-h-screen py-12">
        <div className="section max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">🚗 Vehicles Management</h1>
              <p className="opacity-60">Manage transportation fleet and driver assignments</p>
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

          {/* Create Vehicle Form */}
          <div className="card p-6 mb-8">
            <h2 className="text-xl font-bold mb-6">Add New Vehicle</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Vehicle Type *</label>
                <select
                  name="vehicleType"
                  value={vehicleForm.vehicleType}
                  onChange={handleVehicleChange}
                  className="input w-full"
                >
                  <option value="CAB">🚕 CAB</option>
                  <option value="MINI_BUS">🚐 MINI BUS</option>
                  <option value="BUS">🚌 BUS</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Capacity *</label>
                <input
                  name="capacity"
                  value={vehicleForm.capacity}
                  onChange={handleVehicleChange}
                  placeholder="e.g., 4"
                  type="number"
                  className="input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Driver Name *</label>
                <input
                  name="driverName"
                  value={vehicleForm.driverName}
                  onChange={handleVehicleChange}
                  placeholder="e.g., Rajesh Kumar"
                  className="input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Vehicle Number *</label>
                <input
                  name="vehicleNumber"
                  value={vehicleForm.vehicleNumber}
                  onChange={handleVehicleChange}
                  placeholder="e.g., KA-01-AB-1234"
                  className="input w-full"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2">Availability Status *</label>
                <select
                  name="availabilityStatus"
                  value={vehicleForm.availabilityStatus}
                  onChange={handleVehicleChange}
                  className="input w-full"
                >
                  <option value="AVAILABLE">✅ AVAILABLE</option>
                  <option value="ASSIGNED">🔄 ASSIGNED</option>
                  <option value="UNAVAILABLE">❌ UNAVAILABLE</option>
                </select>
              </div>
            </div>

            <button
              className="btn-primary mt-4"
              onClick={handleCreateVehicle}
            >
              + Add Vehicle
            </button>
          </div>

          {/* Vehicles List */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-6">Fleet Overview ({vehicles.length})</h2>
            <div className="grid gap-4">
              {vehicles.length === 0 ? (
                <div className="text-center py-12 opacity-60">
                  <p className="text-lg">No vehicles yet. Add your first vehicle above!</p>
                </div>
              ) : (
                vehicles.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    className="card p-4 flex items-center justify-between"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{vehicleTypeEmoji[vehicle.vehicleType]}</span>
                        <div>
                          <h3 className="font-bold text-lg">
                            {vehicle.vehicleType.replace("_", " ")} · {vehicle.vehicleNumber}
                          </h3>
                          <div className="flex items-center gap-4 text-sm opacity-70 mt-1">
                            <span className="flex items-center gap-1">
                              <span>👤</span>
                              {vehicle.driverName}
                            </span>
                            <span className="flex items-center gap-1">
                              <span>👥</span>
                              Capacity: {vehicle.capacity}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`badge ${statusColors[vehicle.availabilityStatus]}`}>
                        {vehicle.availabilityStatus}
                      </span>
                      <button
                        className="btn-outline text-red-500 hover:bg-red-500 hover:bg-opacity-10"
                        onClick={() => handleDeleteVehicle(vehicle.id)}
                      >
                        Delete
                      </button>
                    </div>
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
