// Admin page for editing the home content. Loads the current row and hands it
// to the HomeForm.
import { prisma } from "@/lib/prisma";
import { HomeForm } from "./home-form";
import { BackLink } from "@/components/admin/back-link";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const homeContent = await prisma.homeContent.findFirst();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Edit Home Page</h1>
        <BackLink href="/admin" label="Back to dashboard" />
      </div>
      <HomeForm homeContent={homeContent} />
    </div>
  );
}
