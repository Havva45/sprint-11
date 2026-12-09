import { useEffect, useState } from "react";
import { getEventById } from "../api/event-service";
import { getErrorMessage, getErrorStatus } from "../api/client";
import type { CampusEvent } from "../types/campus-event";

interface Result {
  id: string; // bu sonucun hangi id için olduğu
  event: CampusEvent | null;
  error: string;
  notFound: boolean;
}

// Detay ve güncelleme sayfası etkinliği listeden değil, id ile API'den ister.
export function useEventById(id: string) {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let ignore = false;
    getEventById(id)
      .then((event) => {
        if (!ignore) setResult({ id, event, error: "", notFound: false });
      })
      .catch((err) => {
        if (!ignore) {
          setResult({
            id,
            event: null,
            error: getErrorMessage(err),
            notFound: getErrorStatus(err) === 404,
          });
        }
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  // sonuç başka bir id'ye aitse (ya da henüz yoksa) yükleniyor
  const current = result?.id === id ? result : null;
  return {
    event: current?.event ?? null,
    error: current?.error ?? "",
    notFound: current?.notFound ?? false,
    loading: current === null,
  };
}
