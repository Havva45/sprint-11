import { useEffect, useState, type ReactNode } from "react";
import * as authService from "../api/auth-service";
import { getErrorStatus, TOKEN_KEY } from "../api/client";
import type { User } from "../types/user";
import { AuthContext } from "./auth-context";

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // token varsa /auth/me yanıtı gelene kadar karar verme
  const [loading, setLoading] = useState(() => !!localStorage.getItem(TOKEN_KEY));

  // Sayfa yenilenince state sıfırlanır ama token localStorage'da durur.
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return; // token yoksa yapacak bir şey yok

    let ignore = false;
    authService
      .getCurrentUser()
      .then((me) => {
        if (!ignore) setUser(me);
      })
      .catch((err) => {
        // 401: token'ın süresi dolmuş ya da geçersiz -> sil
        if (getErrorStatus(err) === 401) localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  async function login(email: string, password: string) {
    const { token, user } = await authService.login(email, password);
    localStorage.setItem(TOKEN_KEY, token);
    setUser(user);
    return user;
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
