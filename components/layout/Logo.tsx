import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="QuickHire home">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-white" />
        <circle
          cx="15"
          cy="15"
          r="7.5"
          fill="none"
          strokeWidth="4"
          className="stroke-brand"
        />
        <path
          d="m18.5 18.5 6 6"
          strokeWidth="4.5"
          strokeLinecap="round"
          className="stroke-marigold"
        />
      </svg>
      <span className="font-display text-2xl leading-none font-bold">QuickHire</span>
    </Link>
  );
}
