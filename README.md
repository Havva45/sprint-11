# Kampüs Etkinlikleri

Fakültedeki seminer, atölye, söyleşi ve yarışmaları tek yerden takip etmek için React + TypeScript + Vite ile geliştirilmiş bir uygulama.

Havva Nur Yanık · 2416501025
## Özellikler

- React Router ile 10 sayfa (route)
- Veriler kendi REST API'mizden (backend) Axios ile gelir; tek ortak istemci `src/api/client.ts`
- Kayıt, giriş ve oturum (JWT `localStorage`'da; sayfa yenilenince `GET /auth/me` ile geri yüklenir)
- Etkinlik ekleme, güncelleme ve silme yalnızca giriş yapan kullanıcıya; Düzenle/Sil yalnızca etkinliğin sahibine görünür
- Ana sayfa yaklaşanları `/events/upcoming`'ten alır; arama ve kategori API'ye parametre olarak gider
- Her sayfada yükleniyor / hata / boş liste durumları
- Form doğrulama: etkinlik formu, giriş, kayıt ve şifremi unuttum
- Mobil uyumlu tasarım

## Sayfalar

| Yol | Sayfa |
| --- | --- |
| `/` | Ana sayfa (yaklaşan 2 etkinlik) |
| `/etkinlikler` | Tüm etkinlikler, arama ve filtre |
| `/etkinlikler/:id` | Etkinlik detayı |
| `/yonetim` | Etkinlik yönetimi (düzenle / sil) |
| `/yonetim/ekle` | Etkinlik ekle |
| `/yonetim/guncelle/:id` | Etkinlik güncelle |
| `/giris` | Giriş yap |
| `/kayit` | Kayıt ol |
| `/sifremi-unuttum` | Şifremi unuttum |
| `*` | 404 sayfası |

## Repo yapısı

```
frontend/   React + TypeScript + Vite arayüzü (localhost:5173)
backend/    Node.js + Express REST API (localhost:3000)
README.md
```

Backend'in çalıştırma komutları, `PORT` değişkeni ve REST sözleşmesi: [backend/README.md](backend/README.md)

## Frontend klasör yapısı

```
frontend/src/
  components/
    events/   EventCard, EventList, EventFilter, EventDetail
    forms/    EventForm, FormField
    layout/   Header, Navigation, Footer, PageLayout, NotFoundBox
    auth/     ProtectedRoute (giriş isteyen sayfaları sarar)
  api/        client (Axios + token interceptor), event-service, auth-service
  context/    EventProvider + useEvents, AuthProvider + useAuth
  hooks/      useEventById
  pages/      10 sayfa bileşeni
  types/      CampusEvent (_id, owner), User, route yolları
  utils/      tarih dönüştürücüler, sıralama, sahiplik, doğrulama
```

## Çalıştırma

İki terminal gerekir: biri backend, biri frontend. İkisi de açık olmalı.

Backend:

```bash
cd backend
npm install
cp .env.example .env   # MONGODB_URI, JWT_SECRET ve CORS_ORIGIN'i doldurun
npm run seed
npm run dev      # API (http://localhost:3000)
```

Frontend:

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_BASE_URL=http://localhost:3000
npm run dev      # geliştirme sunucusu (http://localhost:5173)
npm run build    # üretim derlemesi
```

