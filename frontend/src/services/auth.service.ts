import { http } from "../api/http";
import type { AuthResponse } from "../types";

type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

type LoginPayload = {
  email: string;
  password: string;
};

export const authService = {
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const response = await http.post<AuthResponse>("/auth/register", payload);
    return response.data;
  },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    const response = await http.post<AuthResponse>("/auth/login", payload);
    return response.data;
  },
};
