"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap py-20">
      <h1 className="text-4xl">This page didn’t load</h1>
      <p className="mt-3 max-w-md text-lg text-muted">
        The board couldn’t be read just now. Nothing you entered was sent.
      </p>
      <button type="button" onClick={reset} className="button mt-6">
        Load it again
      </button>
    </div>
  );
}
