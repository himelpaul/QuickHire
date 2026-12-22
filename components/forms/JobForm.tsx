"use client";

import { useState } from "react";
import { Field, SelectField, TextField } from "@/components/ui/Field";
import { ApiError, createJob } from "@/lib/api";
import { JOB_CATEGORIES, JOB_TYPES, LOCATIONS } from "@/lib/constants";
import type { Job, NewJob } from "@/lib/types";

interface JobFormProps {
  adminKey: string;
  onPublished: (job: Job) => void;
}

export default function JobForm({ adminKey, onPublished }: JobFormProps) {
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});

  async function publish(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const job = Object.fromEntries(new FormData(form)) as unknown as NewJob;

    setSending(true);
    setMessage(null);
    setFields({});
    try {
      const published = await createJob(job, adminKey);
      form.reset();
      onPublished(published);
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

  return (
    <form onSubmit={publish} noValidate className="mt-5 space-y-4">
      <TextField name="title" label="Job title" error={fields.title} />
      <TextField name="company" label="Company" error={fields.company} />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          name="category"
          label="Kind of work"
          options={JOB_CATEGORIES}
          placeholder="Choose"
          error={fields.category}
        />
        <SelectField
          name="location"
          label="Place"
          options={LOCATIONS}
          placeholder="Choose"
          error={fields.location}
        />
        <SelectField name="type" label="Hours" options={JOB_TYPES} error={fields.type} />
        <TextField
          name="deadline"
          label="Closing date (optional)"
          type="date"
          error={fields.deadline}
        />
        <TextField
          name="salary"
          label="Pay (optional)"
          placeholder="৳40,000 – 55,000"
          error={fields.salary}
        />
        <TextField
          name="experience"
          label="Experience (optional)"
          placeholder="2+ years"
          error={fields.experience}
        />
      </div>
      <Field
        name="description"
        label="Description"
        hint="Start a line with a dash to make a list."
        error={fields.description}
      >
        {(props) => <textarea rows={9} {...props} />}
      </Field>
      {message && (
        <p role="alert" className="font-medium text-rust">
          {message}
        </p>
      )}
      <button type="submit" disabled={sending} className="button w-full sm:w-auto">
        {sending ? "Publishing…" : "Publish job"}
      </button>
    </form>
  );
}
