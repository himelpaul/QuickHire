import type { Metadata } from "next";
import MyApplications from "@/components/jobs/MyApplications";
import PageTitle from "@/components/layout/PageTitle";

export const metadata: Metadata = { title: "My applications" };

export default function ApplicationsPage() {
  return (
    <>
      <PageTitle title="My applications">
        The jobs you’ve applied to from this browser.
      </PageTitle>
      <MyApplications />
    </>
  );
}
