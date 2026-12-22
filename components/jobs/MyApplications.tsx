"use client";

import Link from "next/link";
import CompanyMark from "@/components/ui/CompanyMark";
import { browserStore, useBrowserStore } from "@/lib/browser-store";
import { formatDay } from "@/lib/format";

export default function MyApplications() {
  const { applications } = useBrowserStore();

  if (applications.length === 0) {
    return (
      <div className="wrap py-14">
        <h2 className="text-2xl">No applications yet</h2>
        <p className="mt-2 text-muted">
          When you apply for a job, it’s listed here with the date you sent it.
        </p>
        <Link href="/jobs" className="button mt-6">
          Find a job
        </Link>
      </div>
    );
  }

  return (
    <ul className="wrap py-8">
      {applications.map((item) => (
        <li
          key={item._id}
          className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-b border-line py-6 sm:grid-cols-[auto_1fr_auto]"
        >
          <CompanyMark company={item.company} />
          <div className="min-w-0">
            <h2 className="text-[1.375rem]">
              <Link href={`/jobs/${item.jobId}`} className="text-link">
                {item.jobTitle}
              </Link>
            </h2>
            <p className="mt-1 text-muted">
              {item.company}. Sent on {formatDay(item.createdAt)} as {item.email}
            </p>
          </div>
          <button
            type="button"
            onClick={() => browserStore.removeApplication(item._id)}
            className="col-start-2 justify-self-start font-medium text-muted underline underline-offset-4 hover:text-rust sm:col-start-3 sm:self-center"
          >
            Remove from this list
          </button>
        </li>
      ))}
    </ul>
  );
}
