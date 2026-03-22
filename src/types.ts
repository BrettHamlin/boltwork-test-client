/** Client-side types — mirrors API types for now */

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: number;
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}
