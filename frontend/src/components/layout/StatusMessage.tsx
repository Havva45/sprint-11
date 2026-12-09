interface StatusMessageProps {
  loading: boolean;
  error: string;
}

// Yükleniyor / hata durumlarını tek yerde gösterir. İkisi de yoksa null.
function StatusMessage({ loading, error }: StatusMessageProps) {
  if (loading) {
    return <p className="durum-mesaji" role="status">Yükleniyor…</p>;
  }
  if (error) {
    return <p className="mesaj-kutusu hata" role="alert">{error}</p>;
  }
  return null;
}

export default StatusMessage;
