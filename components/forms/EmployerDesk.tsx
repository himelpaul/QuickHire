"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { TextField } from "@/components/ui/Field";
import { ApiError, deleteJob, getApplications, getJobs } from "@/lib/api";
import { browserStore, useBrowserStore } from "@/lib/browser-store";
import { exampleApplications } from "@/lib/example-applications";
import { closingLabel, formatDay, plural } from "@/lib/format";
import type { Application, Job, Storage } from "@/lib/types";
import { useVisibleJobs } from "@/lib/use-jobs";
import JobForm from "./JobForm";

/** Kept in memory only, so opening a job and coming back doesn't ask for it again. */
let openedWith = "";

interface EmployerDeskProps {
  initialJobs: Job[];
  storage: Storage;
}

/**
 * On the sample board anyone can post and take down, in their own browser.
 * With a database that needs the admin key, and visitors get a look without it.
 */
export default function EmployerDesk({ initialJobs, storage }: EmployerDeskProps) {
  const [adminKey, setAdminKey] = useState(openedWith);
  const [error, setError] = useState<string | null>(null);
  const [examples] = useState(exampleApplications);

  async function unlock(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const key = String(new FormData(event.currentTarget).get("adminKey") ?? "");
    try {
      await getApplications(key);
      openedWith = key;
      setAdminKey(key);
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  if (storage === "mongo" && !adminKey) {
    return (
      <div className="wrap grid gap-14 py-10 sm:py-14 lg:grid-cols-[1fr_26rem] lg:gap-16">
        <section aria-labelledby="board" className="min-w-0">
          <h2 id="board" className="text-3xl">
            {plural(initialJobs.length, "job")} on the board
          </h2>
          <p className="mt-2 text-muted">
            The applicants shown here are examples. Real ones need the admin key.
          </p>
          <ul className="mt-5 border-t border-line">
            {initialJobs.map((job) => (
              <PostedJob
                key={job._id}
                job={job}
                applications={examples.filter((item) => item.jobId === job._id)}
              />
            ))}
          </ul>
        </section>
        <section aria-labelledby="unlock">
          <h2 id="unlock" className="text-3xl">
            Run this board
          </h2>
          <form onSubmit={unlock} className="mt-5 space-y-4">
            <TextField
              name="adminKey"
              label="Admin key"
              type="password"
              autoComplete="off"
              hint="Opens posting, taking down and the real applications."
              error={error ?? undefined}
            />
            <button type="submit" className="button">
              Open the employer page
            </button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <Desk initialJobs={initialJobs} storage={storage} adminKey={adminKey} />
  );
}

function Desk({
  initialJobs,
  storage,
  adminKey,
}: EmployerDeskProps & { adminKey: string }) {
  const [serverJobs, setServerJobs] = useState(initialJobs);
  const [received, setReceived] = useState<Application[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [published, setPublished] = useState<Job | null>(null);
  const browser = useBrowserStore();
  const jobs = useVisibleJobs(serverJobs);
  const sample = storage === "sample";
  const applications = sample ? browser.applications : received;

  const load = useCallback(
    () => Promise.all([getJobs(), getApplications(adminKey)]),
    [adminKey],
  );
  const show = ([latestJobs, latestApplications]: [Job[], Application[]]) => {
    setServerJobs(latestJobs);
    setReceived(latestApplications);
  };

  useEffect(() => {
    if (sample) return;
    load()
      .then(show)
      .catch((reason: Error) => setError(reason.message));
  }, [sample, load]);

  async function onPublished(job: Job) {
    setPublished(job);
    if (sample) return browserStore.addJob(job);
    await load()
      .then(show)
      .catch((reason: Error) => setError(reason.message));
  }

  async function remove(job: Job) {
    setError(null);
    try {
      await deleteJob(job._id, adminKey);
      if (published?._id === job._id) setPublished(null);
      if (sample) browserStore.removeJob(job._id);
      else show(await load());
    } catch (reason) {
      setError((reason as ApiError).message);
    }
  }

  return (
    <div className="wrap grid gap-14 py-10 sm:py-14 lg:grid-cols-[1fr_26rem] lg:gap-16">
      <section aria-labelledby="board" className="min-w-0 max-lg:order-2">
        <h2 id="board" className="text-3xl">
          {plural(jobs.length, "job")} on the board
        </h2>
        {error && (
          <p role="alert" className="mt-3 font-medium text-rust">
            {error}
          </p>
        )}
        <ul className="mt-5 border-t border-line">
          {jobs.map((job) => (
            <PostedJob
              key={job._id}
              job={job}
              applications={applications.filter((item) => item.jobId === job._id)}
              onRemove={() => remove(job)}
            />
          ))}
        </ul>
        {browser.removedIds.length > 0 && (
          <button
            type="button"
            onClick={browserStore.restoreJobs}
            className="text-link mt-5"
          >
            Bring back {plural(browser.removedIds.length, "sample job")} you took down
          </button>
        )}
      </section>

      <section aria-labelledby="post">
        <h2 id="post" className="text-3xl">
          Post a job
        </h2>
        <JobForm adminKey={adminKey} onPublished={onPublished} />
        {published && (
          <p role="status" className="mt-4 border-l-4 border-leaf bg-[#e8f6ef] px-4 py-3">
            Published.{" "}
            <Link href={`/jobs/${published._id}`} className="text-link">
              See “{published.title}”
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}

function PostedJob({
  job,
  applications,
  onRemove,
}: {
  job: Job;
  applications: Application[];
  /** Left out where the list is only for looking at. */
  onRemove?: () => Promise<void>;
}) {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!asking) return;
    const cancel = (event: KeyboardEvent) =>
      event.key === "Escape" && setAsking(false);
    window.addEventListener("keydown", cancel);
    return () => window.removeEventListener("keydown", cancel);
  }, [asking]);

  return (
    <li className="border-b border-line py-4">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="min-w-0 flex-1 basis-60">
          <h3 className="text-xl break-words">
            <Link
              href={`/jobs/${job._id}`}
              className="decoration-marigold decoration-3 underline-offset-4 hover:underline"
            >
              {job.title}
            </Link>
          </h3>
          <p suppressHydrationWarning className="text-muted">
            {job.company}, {job.location}. {closingLabel(job.deadline)}
          </p>
        </div>
        {!onRemove ? null : asking ? (
          <p className="flex gap-4 font-medium">
            <button type="button" autoFocus onClick={onRemove} className="text-rust underline underline-offset-4">
              Yes, take it down
            </button>
            <button
              type="button"
              onClick={() => setAsking(false)}
              className="underline underline-offset-4"
            >
              Keep it
            </button>
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setAsking(true)}
            aria-label={`Take down ${job.title} at ${job.company}`}
            className="font-medium text-muted underline underline-offset-4 hover:text-rust"
          >
            Take down
          </button>
        )}
      </div>
      {applications.length > 0 && (
        <details className="mt-3">
          <summary className="font-semibold text-brand">
            {plural(applications.length, "application")}
          </summary>
          <ul className="mt-2 space-y-4 border-l-3 border-line pl-4">
            {applications.map((item) => (
              <li key={item._id} className="break-words">
                <p className="font-semibold">{item.name}</p>
                <p className="text-muted">
                  <span suppressHydrationWarning>
                    {item.email}, sent on {formatDay(item.createdAt)}.
                  </span>{" "}
                  {item.resumeLink && (
                    <a
                      href={item.resumeLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Open CV
                    </a>
                  )}
                </p>
                {item.coverNote && (
                  <p className="mt-1 whitespace-pre-line">{item.coverNote}</p>
                )}
              </li>
            ))}
          </ul>
        </details>
      )}
    </li>
  );
}
