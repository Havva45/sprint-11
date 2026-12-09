import { useRef, useState, type FormEvent } from "react";
import { CATEGORIES, type Category, type EventInput } from "../../types/campus-event";
import { getErrorMessage } from "../../api/client";
import { apiToInputDate, inputToApiDate } from "../../utils/format-date";
import { hasErrors, type Errors } from "../../utils/validate";
import FormField from "./FormField";

type Field = "title" | "category" | "date" | "time" | "location" | "capacity" | "description";

interface FormValues {
  title: string;
  category: Category | "";
  date: string;
  time: string;
  location: string;
  capacity: string;
  description: string;
}

interface EventFormProps {
  initial?: EventInput;
  submitLabel: string;
  sendingLabel?: string;
  // API'ye gönderir; hata fırlatırsa form mesajı gösterir ve kullanıcı sayfada kalır
  onSubmit: (data: EventInput) => Promise<void>;
}

function toValues(e?: EventInput): FormValues {
  return {
    title: e?.title ?? "",
    category: e?.category ?? "",
    date: e ? apiToInputDate(e.date) : "", // API -> kutu
    time: e?.time ?? "",
    location: e?.location ?? "",
    capacity: e ? String(e.capacity) : "",
    description: e?.description ?? "",
  };
}

function validate(v: FormValues): Errors<Field> {
  const errors: Errors<Field> = {};
  const title = v.title.trim();
  if (!title) errors.title = "Etkinlik adı zorunludur.";
  else if (title.length < 3) errors.title = "Etkinlik adı en az 3 karakter olmalıdır.";
  else if (title.length > 80) errors.title = "Etkinlik adı en fazla 80 karakter olabilir.";

  if (!v.category) errors.category = "Bir kategori seçin.";
  if (!v.date) errors.date = "Tarih zorunludur.";
  if (!v.time) errors.time = "Saat zorunludur.";
  if (!v.location.trim()) errors.location = "Yer zorunludur.";

  const cap = Number(v.capacity);
  if (!v.capacity) errors.capacity = "Kontenjan zorunludur.";
  else if (!Number.isInteger(cap) || cap < 1) errors.capacity = "Kontenjan 1 veya daha büyük bir tam sayı olmalıdır.";
  else if (cap > 1000) errors.capacity = "Kontenjan en fazla 1000 olabilir.";

  const desc = v.description.trim();
  if (!desc) errors.description = "Açıklama zorunludur.";
  else if (desc.length < 10) errors.description = "Açıklama en az 10 karakter olmalıdır.";
  return errors;
}

function EventForm({
  initial,
  submitLabel,
  sendingLabel = "Gönderiliyor…",
  onSubmit,
}: EventFormProps) {
  const [values, setValues] = useState<FormValues>(() => toValues(initial));
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  // state bir sonraki render'da güncellenir; aynı karedeki ikinci tıklamayı ref yakalar
  const sendingRef = useRef(false);
  const errors = submitted ? validate(values) : {};

  function set<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (sendingRef.current) return; // çift gönderimi önle
    setSubmitted(true);
    if (hasErrors(validate(values))) return;

    sendingRef.current = true;
    setSending(true);
    setServerError("");
    try {
      // owner gönderilmez: sahibi backend token'dan belirler
      await onSubmit({
        title: values.title.trim(),
        category: values.category as Category,
        date: inputToApiDate(values.date), // kutu -> API (GG-AA-YYYY)
        time: values.time,
        location: values.location.trim(),
        capacity: Number(values.capacity), // metin değil sayı
        description: values.description.trim(),
      });
      // başarılıysa sayfa yönlendirir; düğme kilitli kalır
    } catch (err) {
      setServerError(getErrorMessage(err));
      sendingRef.current = false;
      setSending(false);
    }
  }

  const invalid = (f: Field) =>
    errors[f] ? { "aria-invalid": true, "aria-describedby": `${f}-hata` } : {};

  return (
    <form className="form" noValidate onSubmit={handleSubmit}>
      {serverError && (
        <p className="mesaj-kutusu hata" role="alert">{serverError}</p>
      )}

      <FormField id="title" label="Etkinlik Adı" error={errors.title}>
        <input id="title" type="text" value={values.title}
          onChange={(e) => set("title", e.target.value)} {...invalid("title")} />
      </FormField>

      <FormField id="category" label="Kategori" error={errors.category}>
        <select id="category" value={values.category}
          onChange={(e) => set("category", e.target.value as Category | "")} {...invalid("category")}>
          <option value="">Seçiniz</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </FormField>

      <FormField id="date" label="Tarih" error={errors.date}>
        <input id="date" type="date" value={values.date}
          onChange={(e) => set("date", e.target.value)} {...invalid("date")} />
      </FormField>

      <FormField id="time" label="Saat" error={errors.time}>
        <input id="time" type="time" value={values.time}
          onChange={(e) => set("time", e.target.value)} {...invalid("time")} />
      </FormField>

      <FormField id="location" label="Yer" error={errors.location}>
        <input id="location" type="text" value={values.location}
          onChange={(e) => set("location", e.target.value)} {...invalid("location")} />
      </FormField>

      <FormField id="capacity" label="Kontenjan" error={errors.capacity}>
        <input id="capacity" type="number" min={1} value={values.capacity}
          onChange={(e) => set("capacity", e.target.value)} {...invalid("capacity")} />
      </FormField>

      <FormField id="description" label="Açıklama" error={errors.description}>
        <textarea id="description" rows={6} value={values.description}
          onChange={(e) => set("description", e.target.value)} {...invalid("description")} />
      </FormField>

      <button type="submit" className="buton" disabled={sending}>
        {sending ? sendingLabel : submitLabel}
      </button>
    </form>
  );
}

export default EventForm;
