import { createContext } from "react";
import type { CampusEvent, Category, EventInput } from "../types/campus-event";

export interface EventContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  search: string;
  category: Category | "";
  setSearch: (value: string) => void;
  setCategory: (value: Category | "") => void;
  addEvent: (data: EventInput) => Promise<CampusEvent>;
  updateEvent: (id: string, data: EventInput) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

export const EventContext = createContext<EventContextValue | null>(null);
