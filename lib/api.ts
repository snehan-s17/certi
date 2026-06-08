/**
 * api.ts — Centralized API configuration for CertiGuard AI frontend.
 *
 * Change BACKEND_URL here to point to a different backend (staging, production, etc.)
 * All fetch calls across the codebase should import from this file.
 */

export const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000";

/** Return auth headers with the stored JWT token */
export function authHeaders(): HeadersInit {
  const token = localStorage.getItem("certiguard_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

/** Authenticated GET */
export async function apiGet(path: string) {
  const res = await fetch(`${BACKEND_URL}${path}`, {
    headers: authHeaders(),
  });
  return res;
}

/** Authenticated POST with JSON body */
export async function apiPost(path: string, body: object) {
  const res = await fetch(`${BACKEND_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(body),
  });
  return res;
}

/** Authenticated POST with FormData (file uploads) */
export async function apiUpload(path: string, formData: FormData) {
  const res = await fetch(`${BACKEND_URL}${path}`, {
    method: "POST",
    headers: authHeaders(),
    body: formData,
  });
  return res;
}
