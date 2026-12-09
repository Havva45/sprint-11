export const CATEGORIES = ["Seminer", "Atölye", "Söyleşi", "Yarışma"] as const;

export type Category = (typeof CATEGORIES)[number];

// API'den gelen etkinlik
export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string; // GG-AA-YYYY ("15-10-2026")
  time: string;
  location: string;
  description: string;
  owner: string; // oluşturan kullanıcının _id'si
}

// API'ye gönderilen gövde: _id ve owner'ı backend belirler
export type EventInput = Omit<CampusEvent, "_id" | "owner">;
