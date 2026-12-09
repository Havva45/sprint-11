import { api } from "./client";
import type { CampusEvent, EventInput } from "../types/campus-event";

export interface EventQuery {
  search?: string;
  category?: string;
}

// Boş değerler adrese eklenmesin: /events?search=&category= yerine /events
function cleanParams(query: EventQuery) {
  const params: Record<string, string> = {};
  if (query.search?.trim()) params.search = query.search.trim();
  if (query.category) params.category = query.category;
  return params;
}

export async function getEvents(query: EventQuery = {}) {
  const res = await api.get<CampusEvent[]>("/events", { params: cleanParams(query) });
  return res.data;
}

export async function getUpcomingEvents() {
  const res = await api.get<CampusEvent[]>("/events/upcoming");
  return res.data;
}

export async function getEventById(id: string) {
  const res = await api.get<CampusEvent>(`/events/${id}`);
  return res.data;
}

export async function createEvent(data: EventInput) {
  const res = await api.post<CampusEvent>("/events", data);
  return res.data;
}

export async function updateEvent(id: string, data: EventInput) {
  const res = await api.patch<CampusEvent>(`/events/${id}`, data);
  return res.data;
}

export async function deleteEvent(id: string) {
  await api.delete(`/events/${id}`);
}
