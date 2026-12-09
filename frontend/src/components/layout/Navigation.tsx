import { startTransition } from "react";
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import { ROUTES } from "../../types/pages";

const navClass = ({ isActive }: { isActive: boolean }) => (isActive ? "aktif" : undefined);

function Navigation() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    // Router adres değişimini transition içinde yapar. logout'u da aynı
    // transition'a koyuyoruz; yoksa korumalı sayfa (ör. /yonetim) önce
    // user=null görür ve ana sayfa yerine giriş sayfasına yönlendirir.
    startTransition(() => {
      navigate(ROUTES.home);
      logout();
    });
  }

  return (
    <nav className="navigasyon" aria-label="Ana menü">
      <NavLink to={ROUTES.home} end className={navClass}>Ana Sayfa</NavLink>
      <NavLink to={ROUTES.events} className={navClass}>Etkinlikler</NavLink>

      {user && <NavLink to={ROUTES.admin} className={navClass}>Yönetim</NavLink>}

      {!user && !loading && (
        <>
          <NavLink to={ROUTES.login} className={navClass}>Giriş</NavLink>
          <NavLink to={ROUTES.register} className={navClass}>Kayıt</NavLink>
        </>
      )}

      {user && (
        <div className="oturum">
          <span className="kullanici-adi">{user.name}</span>
          <button type="button" className="cikis-butonu" onClick={handleLogout}>
            Çıkış
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navigation;
