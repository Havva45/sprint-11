import type { CampusEvent } from "../types/campus-event";
import type { User } from "../types/user";

// Düğmeyi gizlemek arayüz içindir; asıl kontrol backend'de (403).
export function isOwner(event: CampusEvent, user: User | null) {
  return !!user && event.owner === user._id;
}
