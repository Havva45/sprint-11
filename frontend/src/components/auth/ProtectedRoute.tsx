import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../../context/useAuth";
import PageLayout from "../layout/PageLayout";
import { ROUTES } from "../../types/pages";

// Giriş isteyen sayfaları sarar.
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // token kontrolü bitmeden karar verme; yoksa yenileyince girişe atılır
  if (loading) {
    return (
      <PageLayout title="Kampüs Etkinlikleri">
        <p className="durum-mesaji" role="status">Yükleniyor…</p>
      </PageLayout>
    );
  }

  if (!user) {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />;
  }

  return children;
}

export default ProtectedRoute;
