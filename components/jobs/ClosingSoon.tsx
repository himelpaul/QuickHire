"use client";

import Link from "next/link";
import { daysUntil } from "@/lib/format";
import type { Job } from "@/lib/types";
import { useVisibleJobs } from "@/lib/use-jobs";

const part = (options: Intl.DateTimeFormatOptions, date: string) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "Asia/Dhaka" }).format(
    new Date(date),
  );

/** The next closing dates, laid out like the pages of a tear-off calendar. */
export default function ClosingSoon({ jobs }: { jobs: Job[] }) {
  const next = useVisibleJobs(jobs, { sort: "closing" })
    .filter((job) => job.deadline && daysUntil(job.deadline) >= 0)
    .slice(0, 4);

  if (next.length === 0) return null;

  return (
    <section className="bg-wash" aria-labelledby="closing">
      <div className="wrap py-14 sm:py-20">
        <h2 id="closing" className="text-3xl">
          Apply to these first
        </h2>
        <p className="mt-2 text-muted">Their closing dates come up soonest.</p>
        <ul className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {next.map((job) => (
            <li key={job._id} className="group relative flex gap-4 lg:block">
              <p
                suppressHydrationWarning
                className="w-20 shrink-0 self-start overflow-hidden rounded-lg border border-line bg-white text-center lg:w-24"
              >
                <span className="block bg-rust py-0.5 font-medium text-white">
                  {part({ month: "long" }, job.deadline as string).slice(0, 3)}
                </span>
                <span className="block py-1 font-display text-4xl leading-tight font-bold lg:text-5xl">
                  {part({ day: "numeric" }, job.deadline as string)}
                </span>
              </p>
              <div className="lg:mt-4">
                <h3 className="text-xl">
                  <Link
                    href={`/jobs/${job._id}`}
                    className="decoration-marigold decoration-3 underline-offset-4 group-hover:underline after:absolute after:inset-0"
                  >
                    {job.title}
                  </Link>
                </h3>
                <p className="mt-1 text-muted">
                  {job.company}, {job.location}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
