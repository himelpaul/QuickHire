import Link from "next/link";
import ApplyForm from "@/components/forms/ApplyForm";
import CompanyMark from "@/components/ui/CompanyMark";
import { closingLabel, isClosed, postedLabel } from "@/lib/format";
import type { Job, Storage } from "@/lib/types";
import Description from "./Description";

export default function JobDetail({ job, storage }: { job: Job; storage: Storage }) {
  const closed = isClosed(job.deadline);
  const facts = [
    ["Pay", job.salary || "Not listed"],
    ["Hours", job.type],
    ["Experience", job.experience || "Not listed"],
    ["Closing", closingLabel(job.deadline).replace(/^Closes /, "")],
  ];

  return (
    <article>
      <header className="border-b border-line bg-wash">
        <div className="wrap py-8 sm:py-12">
          <Link href="/jobs" className="text-link">
            All jobs
          </Link>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
            <CompanyMark company={job.company} large />
            <div className="min-w-0">
              <h1 className="text-4xl break-words sm:text-5xl">{job.title}</h1>
              <p className="mt-2 text-lg text-muted">
                {job.company}, {job.location}
              </p>
            </div>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt className="text-muted">{name}</dt>
                <dd suppressHydrationWarning className="text-lg font-semibold first-letter:uppercase">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          {!closed && (
            <a href="#apply" className="button mt-7 w-full sm:w-auto lg:hidden">
              Go to the application form
            </a>
          )}
        </div>
      </header>

      <div className="wrap grid gap-12 py-10 sm:py-14 lg:grid-cols-[1fr_24rem] lg:gap-16">
        <div>
          <Description text={job.description} />
          <p suppressHydrationWarning className="mt-8 text-muted">
            {postedLabel(job.createdAt)}
          </p>
        </div>
        <section id="apply" aria-labelledby="apply-title">
          {closed ? (
            <>
              <h2 id="apply-title" className="text-2xl">
                Applications are closed
              </h2>
              <p className="mt-2">
                <Link href="/jobs" className="text-link">
                  See jobs that are still open
                </Link>
              </p>
            </>
          ) : (
            <ApplyForm job={job} storage={storage} />
          )}
        </section>
      </div>
    </article>
  );
}
