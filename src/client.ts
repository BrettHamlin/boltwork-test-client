/** API client */

import type { User, ApiResponse } from "./types.ts";

const BASE_URL = "http://127.0.0.1:3001";

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${BASE_URL}/api/users`);
  const body = (await res.json()) as ApiResponse<User[]>;
  if (!body.ok || !body.data) throw new Error(body.error ?? "Failed to fetch users");
  return body.data;
}

export async function fetchUser(id: string): Promise<User> {
  const res = await fetch(`${BASE_URL}/api/users/${id}`);
  const body = (await res.json()) as ApiResponse<User>;
  if (!body.ok || !body.data) throw new Error(body.error ?? "User not found");
  return body.data;
}

export async function createUser(name: string, email: string): Promise<User> {
  const res = await fetch(`${BASE_URL}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });
  const body = (await res.json()) as ApiResponse<User>;
  if (!body.ok || !body.data) throw new Error(body.error ?? "Failed to create user");
  return body.data;
}
