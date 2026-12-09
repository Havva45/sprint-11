import { createContext } from "react";
import type { User } from "../types/user";

export interface AuthContextValue {
  user: User | null;
  loading: boolean; // açılışta token kontrol ediliyor mu?
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
