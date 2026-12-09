// API tarihi "GG-AA-YYYY" ("15-10-2026") verir ve öyle bekler.
// <input type="date"> ise "YYYY-AA-GG" ("2026-10-15") ister.

// API -> kutu: "15-10-2026" -> "2026-10-15"
export function apiToInputDate(value: string) {
  return value ? value.split("-").reverse().join("-") : "";
}

// kutu -> API: "2026-10-15" -> "15-10-2026"
export function inputToApiDate(value: string) {
  return value ? value.split("-").reverse().join("-") : "";
}

// "15-10-2026" -> "15 Ekim 2026"
export function formatDate(value: string) {
  const [d, m, y] = value.split("-").map(Number);
  if (!d || !m || !y) return value;
  // yerel saatle oluşturulur, böylece gün kaymaz
  return new Date(y, m - 1, d).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
