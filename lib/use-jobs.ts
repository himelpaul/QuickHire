"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { filterJobs } from "@/server/utils/filterJobs";
import { getJobs } from "./api";
import { useBrowserStore } from "./browser-store";
import type { Job, JobFilters } from "./types";

/** Lets rows slide to their new place, in browsers that can and if motion is welcome. */
function slide(update: () => void) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) return update();
  document.startViewTransition(() => flushSync(update));
}

/** The list as this visitor sees it: the server's jobs plus their own changes. */
export function useVisibleJobs(jobs: Job[], filters: JobFilters = {}): Job[] {
  const { jobs: own, removedIds } = useBrowserStore();
  const { search, category, location, type, sort } = filters;

  return useMemo(() => {
    if (own.length === 0 && removedIds.length === 0) {
      return filterJobs(jobs, { sort }) as Job[];
    }
    const kept = jobs.filter((job) => !removedIds.includes(job._id));
    const mine = filterJobs(own, { search, category, location, type });
    return filterJobs([...mine, ...kept], { sort }) as Job[];
  }, [jobs, own, removedIds, search, category, location, type, sort]);
}

/** Asks the API again whenever the filters change, a moment after typing stops. */
export function useJobSearch(initialJobs: Job[], filters: JobFilters) {
  const [jobs, setJobs] = useState(initialJobs);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const first = useRef(true);
  const lastSearch = useRef(filters.search);
  const { search, category, location, type, sort } = filters;

  useEffect(() => {
    if (first.current) {
      first.current = false; // the server already rendered this list
      return;
    }
    const typing = lastSearch.current !== search;
    lastSearch.current = search;

    const controller = new AbortController();
    const timer = setTimeout(
      async () => {
        try {
          const found = await getJobs(
            { search, category, location, type, sort },
            controller.signal,
          );
          if (controller.signal.aborted) return;
          slide(() => {
            setJobs(found);
            setError(null);
          });
        } catch (reason) {
          if (controller.signal.aborted) return;
          setError((reason as Error).message);
        }
      },
      typing ? 200 : 0,
    );

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, category, location, type, sort, attempt]);

  return {
    jobs: useVisibleJobs(jobs, filters),
    error,
    retry: () => setAttempt((n) => n + 1),
  };
}
