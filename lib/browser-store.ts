"use client";

import { useSyncExternalStore } from "react";
import type { Application, Job } from "./types";

/**
 * What this visitor did on the board, kept in their own browser: jobs they
 * posted or removed on the sample board, and the applications they sent.
 */
interface BrowserStore {
  jobs: Job[];
  removedIds: string[];
  applications: (Application & { jobTitle: string; company: string })[];
}

const KEY = "quickhire";
const EMPTY: BrowserStore = { jobs: [], removedIds: [], applications: [] };

let cache: BrowserStore | null = null;
const listeners = new Set<() => void>();

function read(): BrowserStore {
  if (cache) return cache;
  try {
    cache = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    cache = EMPTY;
  }
  return cache as BrowserStore;
}

function write(next: BrowserStore) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private windows can refuse storage. The page still works until it closes.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    cache = null;
    notify();
  };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

export const useBrowserStore = () =>
  useSyncExternalStore(subscribe, read, () => EMPTY);

export const browserStore = {
  addJob: (job: Job) => write({ ...read(), jobs: [job, ...read().jobs] }),

  removeJob: (id: string) => {
    const store = read();
    const own = store.jobs.some((job) => job._id === id);
    write({
      ...store,
      jobs: store.jobs.filter((job) => job._id !== id),
      removedIds: own ? store.removedIds : [...store.removedIds, id],
    });
  },

  restoreJobs: () => write({ ...read(), removedIds: [] }),

  addApplication: (application: Application, job: Job) =>
    write({
      ...read(),
      applications: [
        { ...application, jobTitle: job.title, company: job.company },
        ...read().applications,
      ],
    }),

  removeApplication: (id: string) =>
    write({
      ...read(),
      applications: read().applications.filter((item) => item._id !== id),
    }),
};
