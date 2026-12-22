"use client";

import Link from "next/link";
import CompanyMark from "@/components/ui/CompanyMark";
import type { Job } from "@/lib/types";
import { useVisibleJobs } from "@/lib/use-jobs";

export default function CompanyList({ jobs }: { jobs: Job[] }) {
  const companies = new Map<string, Job[]>();
  for (const job of useVisibleJobs(jobs)) {
    companies.set(job.company, [...(companies.get(job.company) ?? []), job]);
  }
  const sorted = [...companies].sort(([a], [b]) => a.localeCompare(b));

  return (
    <ul className="wrap grid gap-x-12 py-10 md:grid-cols-2">
      {sorted.map(([company, open]) => (
        <li key={company} className="flex gap-4 border-b border-line py-6">
          <CompanyMark company={company} />
          <div className="min-w-0">
            <h2 className="text-2xl">{company}</h2>
            <ul className="mt-1.5 space-y-1.5">
              {open.map((job) => (
                <li key={job._id}>
                  <Link href={`/jobs/${job._id}`} className="text-link">
                    {job.title}
                  </Link>{" "}
                  <span className="text-muted">
                    {job.location === "Remote" ? "remote" : `in ${job.location}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
