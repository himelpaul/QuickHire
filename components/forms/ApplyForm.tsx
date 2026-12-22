"use client";

import Link from "next/link";
import { useState } from "react";
import { Field, TextField } from "@/components/ui/Field";
import { ApiError, createApplication } from "@/lib/api";
import { browserStore, useBrowserStore } from "@/lib/browser-store";
import { formatDay } from "@/lib/format";
import type { Job, Storage } from "@/lib/types";

export default function ApplyForm({ job, storage }: { job: Job; storage: Storage }) {
  const { applications } = useBrowserStore();
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});

  const sent = applications.find((item) => item.jobId === job._id);
  const last = applications[0]; // saves typing the same details again

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "");

    setSending(true);
    setMessage(null);
    setFields({});
    try {
      const application = await createApplication({
        jobId: job._id,
        name: value("name"),
        email: value("email"),
        resumeLink: value("resumeLink"),
        coverNote: value("coverNote"),
      });
      browserStore.addApplication(application, job);
    } catch (reason) {
      const error = reason as ApiError;
      const wrong = Object.keys(error.fields ?? {});
      setFields(error.fields ?? {});
      setMessage(wrong.length ? null : error.message);
      const input = form.elements.namedItem(wrong[0] ?? "");
      if (input instanceof HTMLElement) input.focus();
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div role="status" className="border-t-4 border-leaf pt-5">
        <h2 id="apply-title" className="text-2xl">
          You applied on {formatDay(sent.createdAt)}
        </h2>
        <p className="mt-2">
          {storage === "sample"
            ? "This is a demo board, so your application is saved in this browser and wasn’t sent to anyone."
            : `It’s saved with the job. ${job.company} is made up for this demo, so nobody will write back.`}
        </p>
        <Link href="/applications" className="text-link mt-3 inline-block">
          See my applications
        </Link>
      </div>
    );
  }

  return (
    <form
      key={last?._id ?? "blank"}
      onSubmit={send}
      noValidate
      className="space-y-4 border-t-4 border-brand pt-5"
    >
      <h2 id="apply-title" className="text-2xl">
        Apply for this job
      </h2>
      <TextField
        name="name"
        label="Name"
        autoComplete="name"
        defaultValue={last?.name}
        error={fields.name}
      />
      <TextField
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        defaultValue={last?.email}
        error={fields.email}
      />
      <TextField
        name="resumeLink"
        label="Link to your CV"
        type="url"
        inputMode="url"
        defaultValue={last?.resumeLink}
        hint="Google Drive, Dropbox or your own site"
        error={fields.resumeLink}
      />
      <Field name="coverNote" label="Cover note (optional)" error={fields.coverNote}>
        {(props) => <textarea rows={5} {...props} />}
      </Field>
      {message && (
        <p role="alert" className="font-medium text-rust">
          {message}
        </p>
      )}
      <button type="submit" disabled={sending} className="button w-full">
        {sending ? "Sending…" : "Send application"}
      </button>
      <p className="text-[0.95rem] text-muted">
        {storage === "sample"
          ? "This is a demo board. What you send is saved in this browser only."
          : "This is a demo board, so please don’t send private details. What you send is saved, and only the person who runs the board can read it."}
      </p>
    </form>
  );
}
