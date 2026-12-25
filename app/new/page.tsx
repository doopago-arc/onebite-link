import type { Metadata } from "next";
import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import NewLinkForm from "@/components/NewLinkForm";
import PageTitle from "@/components/PageTitle";
import { getFolders } from "@/lib/folders";

export const metadata: Metadata = {
  title: "새 링크",
  description: "저장할 링크의 주소와 폴더를 골라 추가하세요.",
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
