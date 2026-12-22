import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import JobDetail from "@/components/jobs/JobDetail";
import OwnJob from "@/components/jobs/OwnJob";
import { getJob, storage } from "@/lib/board";

const findJob = cache(getJob);

export async function generateMetadata({
  params,
}: PageProps<"/jobs/[id]">): Promise<Metadata> {
  const job = await findJob((await params).id);
  if (!job) return { title: "Job" };
  return {
    title: `${job.title} at ${job.company}`,
    description: `${job.type} in ${job.location}. ${job.salary ?? ""}`.trim(),
  };
}

export default async function JobPage({ params }: PageProps<"/jobs/[id]">) {
  const { id } = await params;
  const job = await findJob(id);

  if (job) return <JobDetail job={job} storage={storage} />;
  if (storage === "sample" && id.startsWith("local-")) return <OwnJob id={id} />;
  notFound();
}
