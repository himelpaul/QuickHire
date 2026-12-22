"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const LINKS = [
  { href: "/jobs", label: "Jobs" },
  { href: "/companies", label: "Companies" },
  { href: "/applications", label: "My applications" },
];

export default function Navbar() {
  const path = usePathname();
  const current = (href: string) => (path?.startsWith(href) ? "page" : undefined);

  return (
    <header className="bg-brand text-white">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="wrap flex flex-wrap items-center gap-x-8 pt-4 pb-2 sm:py-5">
        <Logo />
        <Link
          href="/admin"
          aria-current={current("/admin")}
          className="ml-auto rounded-lg border-2 border-white/50 px-4 py-1.5 font-semibold transition-colors hover:border-white aria-[current]:border-marigold sm:order-3"
        >
          Post a job
        </Link>
        <nav
          aria-label="Main"
          className="-mx-2.5 mt-2 flex w-full sm:order-2 sm:mx-0 sm:mt-0 sm:w-auto sm:gap-2"
        >
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href)}
              className="border-b-3 border-transparent px-2.5 py-2 font-medium whitespace-nowrap transition-colors hover:border-white/50 aria-[current]:border-marigold"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
