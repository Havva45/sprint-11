import { useEffect, useState, type ReactNode } from "react";
import * as eventService from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent, Category, EventInput } from "../types/campus-event";
import { sortByDate } from "../utils/sort-events";
import { EventContext } from "./event-context";

function EventProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  // İlk açılışta ve arama/kategori değişince listeyi API'den iste.
  // Süzmeyi backend yapar: değerler ?search=...&category=... olarak gider.
  useEffect(() => {
    let ignore = false; // eski isteğin geç gelen yanıtı yenisini ezmesin

    // yazarken her harfte istek atmamak için kısa bekleme
    const timer = setTimeout(
      async () => {
        try {
          const list = await eventService.getEvents({ search, category });
          if (!ignore) setEvents(list);
        } catch (err) {
          if (!ignore) setError(getErrorMessage(err));
        } finally {
          if (!ignore) setLoading(false);
        }
      },
      search ? 300 : 0
    );

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [search, category]);

  // Filtre değişince yeni istek başlar: yükleniyor durumuna geç
  function changeSearch(value: string) {
    if (value === search) return;
    setSearch(value);
    setLoading(true);
    setError("");
  }

  function changeCategory(value: Category | "") {
    if (value === category) return;
    setCategory(value);
    setLoading(true);
    setError("");
  }

  // Sıra: önce API, sonra state. State'e backend'in yanıtı yazılır.
  async function addEvent(data: EventInput) {
    const created = await eventService.createEvent(data);
    setEvents((list) => sortByDate([...list, created]));
    return created;
  }

  async function updateEvent(id: string, data: EventInput) {
    const updated = await eventService.updateEvent(id, data);
    setEvents((list) => sortByDate(list.map((e) => (e._id === id ? updated : e))));
    return updated;
  }

  async function deleteEvent(id: string) {
    await eventService.deleteEvent(id);
    setEvents((list) => list.filter((e) => e._id !== id));
  }

  return (
    <EventContext.Provider
      value={{
        events,
        loading,
        error,
        search,
        category,
        setSearch: changeSearch,
        setCategory: changeCategory,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export default EventProvider;
