import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import FormField from "../components/forms/FormField";
import { useAuth } from "../context/useAuth";
import { getErrorMessage, getErrorStatus } from "../api/client";
import { hasErrors, validateEmail, validatePassword } from "../utils/validate";
import { ROUTES } from "../types/pages";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");

  const errors = submitted
    ? { email: validateEmail(email), password: validatePassword(password) }
    : {};

  // korumalı bir sayfadan gelindiyse oraya, yoksa yönetime dön
  const from = (location.state as { from?: string } | null)?.from ?? ROUTES.admin;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    setSubmitted(true);
    const result = { email: validateEmail(email), password: validatePassword(password) };
    if (hasErrors(result)) return;

    setSending(true);
    setServerError("");
    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(
        getErrorStatus(err) === 401 ? "E-posta ya da şifre hatalı." : getErrorMessage(err)
      );
      setSending(false);
    }
  }

  return (
    <PageLayout title="Giriş Yap">
      <form className="form" noValidate onSubmit={handleSubmit}>
        {serverError && <p className="mesaj-kutusu hata" role="alert">{serverError}</p>}

        <FormField id="email" label="E-posta" error={errors.email}>
          <input id="email" type="email" autoComplete="email" value={email}
            aria-invalid={!!errors.email}
            onChange={(e) => setEmail(e.target.value)} />
        </FormField>
        <FormField id="password" label="Şifre" error={errors.password}>
          <input id="password" type="password" autoComplete="current-password" value={password}
            aria-invalid={!!errors.password}
            onChange={(e) => setPassword(e.target.value)} />
        </FormField>
        <button type="submit" className="buton" disabled={sending}>
          {sending ? "Giriş yapılıyor…" : "Giriş yap"}
        </button>
      </form>

      <p className="form-linkleri">
        <Link to={ROUTES.forgot}>Şifremi unuttum</Link>
        <Link to={ROUTES.register}>Hesabın yok mu? Kayıt ol</Link>
      </p>
    </PageLayout>
  );
}

export default LoginPage;
