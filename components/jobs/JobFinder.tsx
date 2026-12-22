"use client";

import Link from "next/link";
import { useState } from "react";
import { searchParams } from "@/lib/api";
import { JOB_CATEGORIES, LOCATIONS } from "@/lib/constants";
import { plural } from "@/lib/format";
import type { Job } from "@/lib/types";
import { useJobSearch } from "@/lib/use-jobs";
import JobList from "./JobList";

const SHOWN = 5;

const place = (location: string) => {
  if (!location) return "anywhere";
  return location === "Remote" ? "from home" : `in ${location}`;
};
const kind = (category: string) => category.toLowerCase() || "any kind of";

interface BlankProps {
  label: string;
  value: string;
  options: string[];
  say: (value: string) => string;
  onChange: (value: string) => void;
}

/** A gap in the sentence. The words set its width; a real select sits on top. */
function Blank({ label, value, options, say, onChange }: BlankProps) {
  return (
    <span className="relative inline-block rounded-md whitespace-nowrap has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-white">
      <span aria-hidden="true" className="text-marigold">
        {say(value)}
        <svg
          viewBox="0 0 14 9"
          className="ml-[0.2em] inline-block h-[0.24em] align-middle"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m1.5 1.5 5.5 5.5 5.5-5.5" />
        </svg>
        <span className="draw absolute inset-x-0 -bottom-[0.02em] h-[0.07em] rounded-full bg-marigold" />
      </span>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="absolute inset-0 w-full appearance-none text-lg text-ink opacity-0"
      >
        {["", ...options].map((option) => (
          <option key={option} value={option}>
            {say(option)}
          </option>
        ))}
      </select>
    </span>
  );
}

export default function JobFinder({ initialJobs }: { initialJobs: Job[] }) {
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const { jobs, error, retry } = useJobSearch(initialJobs, { category, location });

  const query = searchParams({ category, location });
  const allMatches = `/jobs${query ? `?${query}` : ""}`;

  return (
    <>
      <section className="bg-brand text-white">
        <div className="wrap pt-12 pb-16 sm:pt-20 sm:pb-24">
          <h1 className="text-[clamp(2.75rem,8.6vw,6.25rem)] leading-[1.14]! font-bold tracking-[-0.02em]">
            Find me{" "}
            <Blank
              label="Kind of work"
              value={category}
              options={JOB_CATEGORIES}
              say={kind}
              onChange={setCategory}
            />{" "}
            work{" "}
            <Blank
              label="Place"
              value={location}
              options={LOCATIONS}
              say={place}
              onChange={setLocation}
            />
          </h1>
          <p className="mt-8 max-w-lg text-lg text-white/90">
            Change the yellow words and the list below changes with them. Every job
            shows its pay and its closing date before you open it.
          </p>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16" aria-labelledby="matches">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="matches" aria-live="polite" className="text-3xl">
            {plural(jobs.length, "open job")}
          </h2>
          {jobs.length > SHOWN && (
            <Link href={allMatches} className="text-link">
              See all {jobs.length}
            </Link>
          )}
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
          <JobList jobs={jobs.slice(0, SHOWN)} />
        ) : (
          <p className="border-y border-line py-10 text-lg">
            No {category && `${kind(category)} `}jobs {place(location)} today.{" "}
            {location && (
              <button
                type="button"
                className="text-link"
                onClick={() => setLocation("")}
              >
                Look anywhere instead
              </button>
            )}
          </p>
        )}
      </section>
    </>
  );
}
