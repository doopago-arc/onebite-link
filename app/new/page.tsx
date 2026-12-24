import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import NewLinkForm from "@/components/NewLinkForm";
import PageTitle from "@/components/PageTitle";
import { folders } from "@/lib/data";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

export default function NewLinkPage() {
  return (
    <AppShell>
      <PageTitle>새 링크</PageTitle>
      <NewLinkForm folders={folders} />
    </AppShell>
  );
}
