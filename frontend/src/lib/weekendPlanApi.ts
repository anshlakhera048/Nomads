import { api } from './api';

export interface WeekendPlan {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  city: string;
  latitude: number;
  longitude: number;
  primaryInterest: string;
  maxParticipants: number;
  currentParticipants: number;
  availableSpots: number;
  pricePerPerson: number;
  coverImageUrl?: string;
  itinerary?: string;
  featured: boolean;
  aiGenerated: boolean;
  aiScore: number;
  canJoin: boolean;
  isFull: boolean;
}

export async function getAllWeekendPlans(): Promise<WeekendPlan[]> {
  const { data } = await api.get('/api/weekend-plans');
  return data;
}

export async function getRecommendedPlans(): Promise<WeekendPlan[]> {
  const { data } = await api.get('/api/weekend-plans/recommended');
  return data;
}

export async function getWeekendPlan(id: number): Promise<WeekendPlan> {
  const { data } = await api.get(`/api/weekend-plans/${id}`);
  return data;
}

export async function joinWeekendPlan(id: number): Promise<WeekendPlan> {
  const { data } = await api.post(`/api/weekend-plans/${id}/join`);
  return data;
}

export async function leaveWeekendPlan(id: number): Promise<WeekendPlan> {
  const { data } = await api.post(`/api/weekend-plans/${id}/leave`);
  return data;
}

export async function getMyWeekendPlans(): Promise<WeekendPlan[]> {
  const { data } = await api.get('/api/weekend-plans/my-plans');
  return data;
}

export async function createWeekendPlan(request: any): Promise<WeekendPlan> {
  const { data } = await api.post('/api/weekend-plans', request);
  return data;
}
