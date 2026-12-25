import type { Metadata } from "next";
import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import LinkGrid from "@/components/LinkGrid";
import PageTitle from "@/components/PageTitle";
import { getLinks } from "@/lib/links";

export const metadata: Metadata = {
  title: "모든 링크",
  description: "저장해 둔 모든 링크를 한곳에서 확인하세요.",
};

async function AllLinks() {
  return <LinkGrid links={await getLinks()} />;
}

export default function Home() {
  return (
    <AppShell selectedFolderId={null}>
      <PageTitle>모든 링크</PageTitle>
      <Suspense fallback={null}>
        <AllLinks />
      </Suspense>
    </AppShell>
  );
}
