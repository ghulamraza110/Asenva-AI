import { site } from "../site";

/** Client for the existing FastAPI app (app/main.py). Nothing here runs unless VITE_API_URL is set. */

export interface LiveStats {
  people: number;
  compliant: number;
  active_violations: number;
  phone_violations: number;
  ppe_violations: number;
  violation_types: Record<string, number>;
}
export interface LiveLog {
  time: string;
  camera: string;
  worker_id: string;
  violation_type: string;
  evidence: string;
}
export interface Analysis {
  image?: string;
  stats: LiveStats;
  logs: LiveLog[];
}

const base = site.apiUrl.replace(/\/+$/, "");
export const apiConfigured = site.apiUrl !== "";
export const apiLink = (path: string) => `${base}${path}`;

async function request<T>(path: string, init?: RequestInit, timeout = 120_000): Promise<T> {
  const res = await fetch(apiLink(path), { ...init, signal: AbortSignal.timeout(timeout) });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || data.ok === false) {
    throw new Error(data?.error ?? `The AI backend answered with status ${res.status}.`);
  }
  return data as T;
}

function upload(file: File): RequestInit {
  const body = new FormData();
  body.append("file", file);
  return { method: "POST", body };
}

export const api = {
  status: () =>
    request<{ model_loaded: boolean; model_errors: string[]; stats: LiveStats }>("/api/status", undefined, 10_000),
  image: async (file: File) => {
    await request("/api/reset", { method: "POST" });
    return request<Analysis>("/api/image", upload(file));
  },
  uploadVideo: (file: File) => request("/api/video/upload", upload(file), 600_000),
  stopVideo: () => request("/api/video/stop", { method: "POST" }),
  streamUrl: () => apiLink(`/api/video/stream?t=${Date.now()}`),
  logs: () => request<Analysis>("/api/logs", undefined, 10_000),
};
