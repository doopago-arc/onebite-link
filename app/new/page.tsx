import type { Metadata } from "next";
import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import NewLinkForm from "@/components/NewLinkForm";
import PageTitle from "@/components/PageTitle";
import { getFolders } from "@/lib/folders";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

async function FolderForm() {
  const folders = await getFolders();

  return <NewLinkForm folders={folders} />;
}

export default function NewLinkPage() {
  return (
    <AppShell>
      <PageTitle>새 링크</PageTitle>
      <Suspense fallback={null}>
        <FolderForm />
      </Suspense>
    </AppShell>
  );
}
