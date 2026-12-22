import type { Metadata } from "next";
import EmployerDesk from "@/components/forms/EmployerDesk";
import PageTitle from "@/components/layout/PageTitle";
import { listJobs, storage } from "@/lib/board";

export const metadata: Metadata = { title: "For employers" };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  return (
    <>
      <PageTitle title="For employers">
        {storage === "sample"
          ? "Post a job, take one down, and read who applied. This is a demo board, so only you see your changes."
          : "Post a job, take one down, and read who applied. Without the admin key you see an example."}
      </PageTitle>
      <EmployerDesk initialJobs={await listJobs()} storage={storage} />
    </>
  );
}
