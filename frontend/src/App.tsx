import { Route, Routes } from "react-router";
import "./App.css";

import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import EventDetailPage from "./pages/EventDetailPage";
import AdminPage from "./pages/AdminPage";
import AddEventPage from "./pages/AddEventPage";
import UpdateEventPage from "./pages/UpdateEventPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// 10 route
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/etkinlikler" element={<EventsPage />} />
      <Route path="/etkinlikler/:id" element={<EventDetailPage />} />
      <Route path="/yonetim" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
      <Route path="/yonetim/ekle" element={<ProtectedRoute><AddEventPage /></ProtectedRoute>} />
      <Route path="/yonetim/guncelle/:id" element={<ProtectedRoute><UpdateEventPage /></ProtectedRoute>} />
      <Route path="/giris" element={<LoginPage />} />
      <Route path="/kayit" element={<RegisterPage />} />
      <Route path="/sifremi-unuttum" element={<ForgotPasswordPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
