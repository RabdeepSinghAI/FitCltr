import { apiClient } from './client';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export async function registerRequest(email: string, password: string, name: string) {
  const { data } = await apiClient.post<AuthResponse>('/auth/register', { email, password, name });
  return data;
}

export async function loginRequest(email: string, password: string) {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', { email, password });
  return data;
}
