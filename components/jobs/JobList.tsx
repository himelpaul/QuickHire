import Link from "next/link";
import CompanyMark from "@/components/ui/CompanyMark";
import { closingLabel, daysUntil } from "@/lib/format";
import type { Job } from "@/lib/types";

function JobRow({ job }: { job: Job }) {
  const soon = job.deadline ? daysUntil(job.deadline) <= 7 : false;

  return (
    <li
      style={{ viewTransitionName: `job-${job._id}` }}
      className="group relative grid grid-cols-[auto_1fr] gap-x-4 border-b border-line py-5 md:grid-cols-[auto_1fr_11rem_9rem] md:items-center md:gap-x-6"
    >
      <CompanyMark company={job.company} />
      <div className="min-w-0">
        <h3 className="text-[1.375rem]">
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
      <p className="col-start-2 mt-2 font-medium md:col-start-3 md:mt-0">
        {job.salary || "Salary not listed"}
        <span className="block font-normal text-muted">{job.type}</span>
      </p>
      <p
        suppressHydrationWarning
        className={`col-start-2 md:col-start-4 md:text-right ${
          soon ? "font-medium text-rust" : "text-muted"
        }`}
      >
        {closingLabel(job.deadline)}
      </p>
    </li>
  );
}

export default function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <ul className="border-t border-line">
      {jobs.map((job) => (
        <JobRow key={job._id} job={job} />
      ))}
    </ul>
  );
}
