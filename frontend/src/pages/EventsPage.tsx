import { useEffect, useRef } from "react";
import PageLayout from "../components/layout/PageLayout";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";
import StatusMessage from "../components/layout/StatusMessage";
import { useEvents } from "../context/useEvents";

function EventsPage() {
  const { events, loading, error, search, category, setSearch, setCategory } = useEvents();

  // Sayfadan çıkınca filtreleri sıfırla; yönetim sayfası tam listeyi görsün.
  // (setter'lar her render'da yeni; en güncelini ref'ten al)
  const resetRef = useRef(() => {});
  useEffect(() => {
    resetRef.current = () => {
      setSearch("");
      setCategory("");
    };
  });
  useEffect(() => () => resetRef.current(), []);

  const filtering = search.trim() !== "" || category !== "";

  return (
    <PageLayout title="Tüm Etkinlikler" text="Kampüste düzenlenen tüm etkinlikler.">
      <EventFilter
        searchText={search}
        selectedCategory={category}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
      />

      <StatusMessage loading={loading} error={error} />

      {!loading && !error && (
        <>
          <p id="sonuc" aria-live="polite">
            {events.length === 0
              ? filtering
                ? "Aramanıza uygun etkinlik bulunamadı."
                : "Henüz etkinlik yok."
              : `${events.length} etkinlik listeleniyor.`}
          </p>
          {events.length > 0 && <EventList events={events} />}
        </>
      )}
    </PageLayout>
  );
}

export default EventsPage;
