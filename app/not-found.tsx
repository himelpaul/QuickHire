import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20">
      <h1 className="text-4xl">There’s nothing at this address</h1>
      <p className="mt-3 max-w-md text-lg text-muted">
        If you followed a link to a job, it has probably been filled and taken down.
      </p>
      <Link href="/jobs" className="button mt-6">
        See open jobs
      </Link>
    </div>
  );
}
