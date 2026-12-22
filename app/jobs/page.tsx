import type { Metadata } from "next";
import JobBoard from "@/components/jobs/JobBoard";
import PageTitle from "@/components/layout/PageTitle";
import { listJobs } from "@/lib/board";
import type { JobFilters } from "@/lib/types";

export const metadata: Metadata = { title: "Jobs" };

const NAMES = ["search", "category", "location", "type", "sort"] as const;

export default async function JobsPage({ searchParams }: PageProps<"/jobs">) {
  const params = await searchParams;
  const filters: JobFilters = {};
  for (const name of NAMES) {
    const value = params[name];
    if (typeof value === "string") filters[name] = value;
  }

  return (
    <>
      <PageTitle title="Jobs" />
      <JobBoard
        key={JSON.stringify(filters)}
        initialJobs={await listJobs(filters)}
        initialFilters={filters}
      />
    </>
  );
}
