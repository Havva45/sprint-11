import type { CampusEvent } from "../types/campus-event";
import { apiToInputDate } from "./format-date";

// GG-AA-YYYY metin olarak sıralanamaz; YYYY-AA-GG'ye çevirip karşılaştır
export function sortByDate(list: CampusEvent[]): CampusEvent[] {
  const key = (e: CampusEvent) => `${apiToInputDate(e.date)}T${e.time}`;
  return [...list].sort((a, b) => key(a).localeCompare(key(b)));
}
