import "server-only";
import store from "@/server/store";
import type { Job, JobFilters, Storage } from "./types";

// Pages read the board directly while they render on the server, and the
// browser goes through /api/jobs. Both end up in the same store.
export const storage = store.mode as Storage;

export const listJobs = (filters: JobFilters = {}) =>
  store.listJobs(filters) as Promise<Job[]>;

export const getJob = (id: string) => store.getJob(id) as Promise<Job | null>;
