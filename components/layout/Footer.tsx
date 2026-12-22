import Link from "next/link";
import { storage } from "@/lib/board";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="wrap flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-md">
          <p className="font-display text-2xl font-bold text-white">QuickHire</p>
          <p className="mt-2">
            A project by Himel Paul, from Dhaka.
            {storage === "sample" &&
              " The companies and jobs here are made up for the demo."}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium text-white">
          <li>
            <Link href="/jobs" className="underline-offset-4 hover:underline">
              All jobs
            </Link>
          </li>
          <li>
            <Link href="/admin" className="underline-offset-4 hover:underline">
              For employers
            </Link>
          </li>
          <li>
            <a
              href="https://github.com/himelpaul/QuickHire"
              className="underline-offset-4 hover:underline"
            >
              Code on GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
