import type { Metadata } from "next";
import CompanyList from "@/components/jobs/CompanyList";
import PageTitle from "@/components/layout/PageTitle";
import { listJobs } from "@/lib/board";

export const metadata: Metadata = { title: "Companies" };
export const dynamic = "force-dynamic";

export default async function CompaniesPage() {
  return (
    <>
      <PageTitle title="Companies">Who is hiring, and for what.</PageTitle>
      <CompanyList jobs={await listJobs()} />
    </>
  );
}
