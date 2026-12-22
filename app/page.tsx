import Link from "next/link";
import ClosingSoon from "@/components/jobs/ClosingSoon";
import JobFinder from "@/components/jobs/JobFinder";
import { listJobs } from "@/lib/board";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const jobs = await listJobs();

  return (
    <>
      <JobFinder initialJobs={jobs} />
      <ClosingSoon jobs={jobs} />
      <section className="bg-marigold">
        <div className="wrap flex flex-col items-start gap-6 py-12 sm:flex-row sm:items-center sm:justify-between sm:py-14">
          <div>
            <h2 className="text-3xl sm:text-4xl">Hiring someone?</h2>
            <p className="mt-2 max-w-md text-lg">
              Write the job, publish it, and read every application on one page.
            </p>
          </div>
          <Link href="/admin" className="button button-ink">
            Post a job
          </Link>
        </div>
      </section>
    </>
  );
}
