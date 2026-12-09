import { useNavigate, useParams } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import EventForm from "../components/forms/EventForm";
import NotFoundBox from "../components/layout/NotFoundBox";
import { useEventById } from "../hooks/useEventById";
import { useAuth } from "../context/useAuth";
import { useEvents } from "../context/useEvents";
import { ROUTES } from "../types/pages";
import { isOwner } from "../utils/is-owner";

function UpdateEventPage() {
  const { id = "" } = useParams();
  const { user } = useAuth();
  const { updateEvent } = useEvents();
  const navigate = useNavigate();
  const { event, loading, error, notFound } = useEventById(id);

  if (loading) {
    return (
      <PageLayout title="Etkinlik Güncelle">
        <p className="durum-mesaji" role="status">Yükleniyor…</p>
      </PageLayout>
    );
  }

  if (error || !event) {
    return (
      <PageLayout title={notFound ? "Etkinlik Bulunamadı" : "Etkinlik Güncelle"}>
        <div role="alert">
          <NotFoundBox
            text={notFound ? "Güncellenecek etkinlik bulunamadı." : error}
            to={ROUTES.admin}
            linkText="← Yönetime dön"
          />
        </div>
      </PageLayout>
    );
  }

  // Sahibi değilse form yerine mesaj
  if (!isOwner(event, user)) {
    return (
      <PageLayout title={event.title} text={`${event.category} · ${event.location}`}>
        <div role="alert">
          <NotFoundBox
            text="Bu etkinlik size ait değil. Yalnızca kendi etkinliklerinizi düzenleyebilirsiniz."
            to={ROUTES.admin}
            linkText="← Yönetime dön"
          />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={event.title} text={`${event.category} · ${event.location}`}>
      <h2>Etkinlik Güncelle</h2>
      <EventForm
        key={event._id}
        initial={event}
        submitLabel="Güncelle"
        onSubmit={async (data) => {
          await updateEvent(event._id, data);
          navigate(ROUTES.detail(event._id));
        }}
      />
    </PageLayout>
  );
}

export default UpdateEventPage;
