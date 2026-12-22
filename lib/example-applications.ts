import type { Application } from "./types";

const DAY = 24 * 60 * 60 * 1000;
const daysAgo = (days: number) => new Date(Date.now() - days * DAY).toISOString();

/** Invented applicants for the employer page as visitors without the key see it. */
export const exampleApplications = (): Application[] => [
  {
    _id: "example-1",
    jobId: "product-designer-rickshaw-labs",
    name: "Example applicant 1",
    email: "applicant1@example.com",
    resumeLink: "",
    coverNote:
      "I designed the ticket flow for a ferry company and tested it with passengers at the terminal. I’d like to do the same for daily commuters.",
    createdAt: daysAgo(0),
  },
  {
    _id: "example-2",
    jobId: "product-designer-rickshaw-labs",
    name: "Example applicant 2",
    email: "applicant2@example.com",
    resumeLink: "",
    createdAt: daysAgo(1),
  },
  {
    _id: "example-3",
    jobId: "frontend-developer-tuntuni-pay",
    name: "Example applicant 3",
    email: "applicant3@example.com",
    resumeLink: "",
    coverNote: "Two years with React and TypeScript, mostly on slow phones.",
    createdAt: daysAgo(1),
  },
];
