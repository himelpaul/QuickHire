import type {
  Application,
  Job,
  JobFilters,
  NewApplication,
  NewJob,
} from "./types";

/** An answer the API refused, with a message for each field it was unhappy with. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers },
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError("No connection. Check your internet and try again.", 0);
  }

  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    throw new ApiError(
      json?.message ?? "The server didn't answer. Try again in a moment.",
      res.status,
      json?.errors,
    );
  }
  return json.data as T;
}

const adminHeader = (key?: string): HeadersInit =>
  key ? { "x-admin-key": key } : {};

export function searchParams(filters: JobFilters) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(filters)) {
    if (value) params.set(name, value);
  }
  return params.toString();
}

export function getJobs(filters: JobFilters = {}, signal?: AbortSignal) {
  const query = searchParams(filters);
  return request<Job[]>(`/jobs${query ? `?${query}` : ""}`, { signal });
}

export const createJob = (job: NewJob, adminKey?: string) =>
  request<Job>("/jobs", {
    method: "POST",
    body: JSON.stringify(job),
    headers: adminHeader(adminKey),
  });

export const deleteJob = (id: string, adminKey?: string) =>
  request<void>(`/jobs/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: adminHeader(adminKey),
  });

export const createApplication = (application: NewApplication) =>
  request<Application>("/applications", {
    method: "POST",
    body: JSON.stringify(application),
  });

export const getApplications = (adminKey?: string) =>
  request<Application[]>("/applications", { headers: adminHeader(adminKey) });
