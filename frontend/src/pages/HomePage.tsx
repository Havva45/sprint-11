import { useEffect, useState } from "react";
import { Link } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import EventList from "../components/events/EventList";
import StatusMessage from "../components/layout/StatusMessage";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import { ROUTES } from "../types/pages";

const SHOW_COUNT = 2;

function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Yaklaşanlar /events/upcoming'ten gelir (bugün ve sonrası, en yakın önce)
  useEffect(() => {
    let ignore = false;
    getUpcomingEvents()
      .then((list) => {
        if (!ignore) setUpcoming(list.slice(0, SHOW_COUNT));
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <PageLayout
      title="Kampüs Etkinlikleri"
      text="Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin."
    >
      <h2>Yaklaşan Etkinlikler</h2>
      <StatusMessage loading={loading} error={error} />
      {!loading && !error && (
        <EventList events={upcoming} emptyText="Henüz etkinlik yok." />
      )}
      <p className="alt-aksiyon">
        <Link to={ROUTES.events} className="buton">
          Tüm etkinlikleri gör
        </Link>
      </p>
    </PageLayout>
  );
}

export default HomePage;
