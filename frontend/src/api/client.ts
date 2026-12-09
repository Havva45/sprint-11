import axios from "axios";

export const TOKEN_KEY = "token";

// Bütün istekler bu tek istemciden geçer; adres yalnızca .env'den gelir.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Her istekten hemen önce: token varsa Authorization başlığına ekle.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Hatanın durum kodu (yanıt hiç yoksa undefined).
export function getErrorStatus(err: unknown): number | undefined {
  return axios.isAxiosError(err) ? err.response?.status : undefined;
}

// Yakalanan hatayı kullanıcıya gösterilecek tek cümleye çevirir.
export function getErrorMessage(err: unknown): string {
  if (!axios.isAxiosError(err)) return "Beklenmeyen bir hata oluştu.";
  if (!err.response) return "Sunucuya ulaşılamadı. Backend çalışıyor mu?";

  switch (err.response.status) {
    case 401:
      return "Giriş yapmalısınız.";
    case 403:
      return "Bu etkinlik size ait değil.";
    case 404:
      return "Kayıt bulunamadı.";
    default: {
      const data = err.response.data as { error?: { message?: string } } | undefined;
      return data?.error?.message ?? "Beklenmeyen bir hata oluştu.";
    }
  }
}
