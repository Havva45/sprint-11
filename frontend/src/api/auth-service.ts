import { api } from "./client";
import type { User } from "../types/user";

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export async function register(data: RegisterData) {
  const res = await api.post<User>("/auth/register", data);
  return res.data;
}

export async function login(email: string, password: string) {
  const res = await api.post<LoginResponse>("/auth/login", { email, password });
  return res.data;
}

export async function getCurrentUser() {
  const res = await api.get<User>("/auth/me");
  return res.data;
}
