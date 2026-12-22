"use client";

import Link from "next/link";
import { useBrowserStore } from "@/lib/browser-store";
import JobDetail from "./JobDetail";

/** A job this visitor posted themselves, which only their browser knows about. */
export default function OwnJob({ id }: { id: string }) {
  const job = useBrowserStore().jobs.find((item) => item._id === id);

  if (job) return <JobDetail job={job} storage="sample" />;

  return (
    <div className="wrap py-20">
      <h1 className="text-4xl">This job isn’t on the board</h1>
      <p className="mt-3 max-w-md text-lg text-muted">
        It may have been removed, or it was posted in another browser.
      </p>
      <Link href="/jobs" className="button mt-6">
        See open jobs
      </Link>
    </div>
  );
}
