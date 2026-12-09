import { Link } from "react-router";
import type { CampusEvent } from "../../types/campus-event";
import { formatDate } from "../../utils/format-date";
import { ROUTES } from "../../types/pages";

interface EventDetailProps {
  event: CampusEvent;
  canEdit?: boolean; // yalnızca etkinliğin sahibine true
}

function EventDetail({ event, canEdit = false }: EventDetailProps) {
  return (
    <div className="detay-kapsayici tek">
      <div className="detay-sol">
        <Kunye event={event} />

        <h2>Açıklama</h2>
        <p className="aciklama">{event.description}</p>

        <div className="islem-butonlari">
          <Link to={ROUTES.events} className="buton">
            ← Listeye dön
          </Link>
          {canEdit && (
            <Link to={ROUTES.update(event._id)} className="buton">
              Bu etkinliği güncelle
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function Kunye({ event }: { event: CampusEvent }) {
  return (
    <aside className="kunye-kart">
      <h2>Etkinlik Künyesi</h2>
      <dl className="kunye-kutusu">
        <dt>Tarih</dt>
        <dd>
          {formatDate(event.date)}
          {event.time && `, ${event.time}`}
        </dd>
        <dt>Yer</dt>
        <dd>{event.location}</dd>
        <dt>Kategori</dt>
        <dd>{event.category}</dd>
        <dt>Kontenjan</dt>
        <dd>{event.capacity} kişi</dd>
      </dl>
    </aside>
  );
}

export default EventDetail;
