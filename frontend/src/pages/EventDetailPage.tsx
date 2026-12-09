import { useParams } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import EventDetail from "../components/events/EventDetail";
import NotFoundBox from "../components/layout/NotFoundBox";
import { useEventById } from "../hooks/useEventById";
import { useAuth } from "../context/useAuth";
import { ROUTES } from "../types/pages";
import { isOwner } from "../utils/is-owner";

function EventDetailPage() {
  const { id = "" } = useParams();
  const { user, loading: authLoading } = useAuth();
  const { event, loading, error, notFound } = useEventById(id);

  // oturum kontrolü de bitsin: "güncelle" bağlantısı sonradan belirmesin
  if (loading || authLoading) {
    return (
      <PageLayout title="Etkinlik Detayı">
        <p className="durum-mesaji" role="status">Yükleniyor…</p>
      </PageLayout>
    );
  }

  if (error || !event) {
    return (
      <PageLayout title={notFound ? "Etkinlik Bulunamadı" : "Etkinlik Detayı"}>
        <div role="alert">
          <NotFoundBox
            text={notFound ? "Etkinlik bulunamadı. Silinmiş ya da hiç olmamış olabilir." : error}
            to={ROUTES.events}
            linkText="← Listeye dön"
          />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={event.title} text={`${event.category} · ${event.location}`}>
      <EventDetail event={event} canEdit={isOwner(event, user)} />
    </PageLayout>
  );
}

export default EventDetailPage;
