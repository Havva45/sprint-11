import { useState } from "react";
import { Link } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import StatusMessage from "../components/layout/StatusMessage";
import { useEvents } from "../context/useEvents";
import { useAuth } from "../context/useAuth";
import { getErrorMessage } from "../api/client";
import { formatDate } from "../utils/format-date";
import { isOwner } from "../utils/is-owner";
import { ROUTES } from "../types/pages";
import type { CampusEvent } from "../types/campus-event";

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [deleteError, setDeleteError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  async function handleDelete(event: CampusEvent) {
    if (!window.confirm(`"${event.title}" silinsin mi?`)) return;
    setDeleteError("");
    setDeletingId(event._id);
    try {
      await deleteEvent(event._id); // önce API, sonra state (context'te)
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    } finally {
      setDeletingId("");
    }
  }

  return (
    <PageLayout title="Etkinlik Yönetimi">
      <p>
        <Link to={ROUTES.add} className="buton">+ Yeni etkinlik</Link>
      </p>

      {deleteError && <p className="mesaj-kutusu hata" role="alert">{deleteError}</p>}

      <StatusMessage loading={loading} error={error} />

      {!loading && !error && events.length === 0 && (
        <p className="bos-mesaj">Henüz etkinlik yok. Yeni bir etkinlik ekleyin.</p>
      )}

      {!loading && !error && events.length > 0 && (
        <div className="tablo-kapsayici">
          <table className="yonetim-tablosu">
            <thead>
              <tr>
                <th scope="col">Etkinlik</th>
                <th scope="col">Tarih</th>
                <th scope="col">Kategori</th>
                <th scope="col">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event._id}>
                  <td data-label="Etkinlik">
                    <Link to={ROUTES.detail(event._id)}>{event.title}</Link>
                  </td>
                  <td data-label="Tarih">{formatDate(event.date)}</td>
                  <td data-label="Kategori">{event.category}</td>
                  <td data-label="İşlemler">
                    {isOwner(event, user) ? (
                      <div className="islem-butonlari">
                        <Link to={ROUTES.update(event._id)} className="buton kucuk">Düzenle</Link>
                        <button type="button" className="buton kucuk tehlike"
                          disabled={deletingId === event._id}
                          onClick={() => handleDelete(event)}>
                          {deletingId === event._id ? "Siliniyor…" : "Sil"}
                        </button>
                      </div>
                    ) : (
                      <span className="soluk-metin">Başkasına ait</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </PageLayout>
  );
}

export default AdminPage;
