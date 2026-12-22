"use client";

import { useEffect, useState } from "react";
import { searchParams } from "@/lib/api";
import { JOB_CATEGORIES, JOB_TYPES, LOCATIONS } from "@/lib/constants";
import { plural } from "@/lib/format";
import type { Job, JobFilters } from "@/lib/types";
import { useJobSearch } from "@/lib/use-jobs";
import JobList from "./JobList";

const FILTERS = [
  { name: "category", label: "Kind of work", all: "Any kind", options: JOB_CATEGORIES },
  { name: "location", label: "Place", all: "Anywhere", options: LOCATIONS },
  { name: "type", label: "Hours", all: "Any hours", options: JOB_TYPES },
] as const;

interface JobBoardProps {
  initialJobs: Job[];
  initialFilters: JobFilters;
}

export default function JobBoard({ initialJobs, initialFilters }: JobBoardProps) {
  const [filters, setFilters] = useState(initialFilters);
  const { jobs, error, retry } = useJobSearch(initialJobs, filters);

  const { sort, ...narrowing } = filters;
  const narrowed = Object.values(narrowing).some(Boolean);
  const query = searchParams(filters);

  // Keeps the address in step, so a search can be shared or reloaded.
  useEffect(() => {
    window.history.replaceState(null, "", query ? `?${query}` : "/jobs");
  }, [query]);

  const change = (name: keyof JobFilters, value: string) =>
    setFilters((current) => ({ ...current, [name]: value }));

  return (
    <>
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="border-b border-line bg-wash"
      >
        <div className="wrap grid gap-4 py-7 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <label htmlFor="search" className="mb-1 block font-medium">
              Title or company
            </label>
            <input
              id="search"
              type="search"
              value={filters.search ?? ""}
              onChange={(event) => change("search", event.target.value)}
              placeholder="Try designer or Dhanshiri"
              className="field"
              autoComplete="off"
            />
          </div>
          {FILTERS.map(({ name, label, all, options }) => (
            <div key={name}>
              <label htmlFor={name} className="mb-1 block font-medium">
                {label}
              </label>
              <select
                id={name}
                value={filters[name] ?? ""}
                onChange={(event) => change(name, event.target.value)}
                className="field"
              >
                <option value="">{all}</option>
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </form>

      <div className="wrap py-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p aria-live="polite" className="font-display text-2xl font-bold">
            {plural(jobs.length, "job")}
          </p>
          <fieldset className="flex gap-1">
            <legend className="sr-only">Sort by</legend>
            {[
              { value: "", label: "Newest" },
              { value: "closing", label: "Closing soon" },
            ].map((option) => (
              <label
                key={option.label}
                className="cursor-pointer rounded-lg px-3 py-1.5 font-medium text-muted hover:text-ink has-checked:bg-brand-tint has-checked:text-brand-dark has-focus-visible:outline-3 has-focus-visible:outline-marigold"
              >
                <input
                  type="radio"
                  name="sort"
                  className="sr-only"
                  checked={(sort ?? "") === option.value}
                  onChange={() => change("sort", option.value)}
                />
                {option.label}
              </label>
            ))}
          </fieldset>
        </div>

        {error && (
          <p role="alert" className="mb-4 font-medium text-rust">
            {error}{" "}
            <button type="button" onClick={retry} className="text-link">
              Try again
            </button>
          </p>
        )}

        {jobs.length > 0 ? (
          <JobList jobs={jobs} />
        ) : (
          <div className="border-y border-line py-12">
            <h2 className="text-2xl">Nothing matches that yet</h2>
            <p className="mt-2 text-muted">
              Try a shorter word, or fewer filters.
            </p>
            {narrowed && (
              <button
                type="button"
                onClick={() => setFilters({ sort })}
                className="button mt-5"
              >
                Show every job
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
