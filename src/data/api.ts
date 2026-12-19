// Panggilan ke backend Lumora (lumora-api). Alamat dari EXPO_PUBLIC_API_URL.
// Di emulator Android localhost = emulator itu sendiri; pakai http://10.0.2.2:8080. Di HP asli pakai IP laptop.
import type { ImageSourcePropType } from "react-native";

export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? "http://127.0.0.1:8080").replace(/\/$/, "");

let onUnauthorized: (() => void) | null = null;
/** Dipanggil sekali token pelanggan ditolak server (sesi habis). Didaftarkan oleh penyimpanan sesi. */
export const setUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler;
};

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/v1/${path}`);
  } catch {
    throw new ApiError(`API tidak bisa dihubungi di ${API_URL}. Pastikan backend berjalan dan alamatnya benar.`, 0);
  }
  if (!response.ok) throw new ApiError(`API menjawab ${response.status} untuk ${path}.`, response.status);
  return ((await response.json()) as { data: T }).data;
}

type MediaAsset = { path: string };

export async function mediaIndex() {
  return new Map((await apiGet<MediaAsset[]>("media-assets")).map((a) => [a.path, a]));
}

/** Gambar dari penyimpanan media backend. */
export function toImage(index: Map<string, MediaAsset>, path: string | null | undefined): ImageSourcePropType {
  return { uri: `${API_URL}/media/${path ?? ""}` };
}

/** Panggilan atas nama pelanggan (/v1/me/*) dan tulis (POST/PUT/PATCH/DELETE). `token` kosong = tanpa login. */
export async function apiSend<T = unknown>(method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE", path: string, options: { token?: string | null; body?: unknown; /** Kembalikan seluruh badan jawaban (mis. data + total + unread), bukan hanya `data`. */ raw?: boolean } = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/v1/${path}`, {
      method,
      headers: {
        ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
        ...(options.body === undefined ? {} : { "content-type": "application/json" }),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError(`API tidak bisa dihubungi di ${API_URL}. Pastikan backend berjalan dan alamatnya benar.`, 0);
  }
  if (response.status === 204) return undefined as T;
  const body = (await response.json().catch(() => null)) as { data?: T; error?: { message?: string } } | null;
  // Token ditolak: sesi habis atau akun dinonaktifkan. Percobaan masuk (tanpa token) tidak termasuk.
  if (response.status === 401 && options.token) onUnauthorized?.();
  if (!response.ok) throw new ApiError(body?.error?.message ?? `API menjawab ${response.status}.`, response.status);
  return (options.raw ? body : body?.data) as T;
}
