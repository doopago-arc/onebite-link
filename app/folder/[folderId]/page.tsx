import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import LinkGrid from "@/components/LinkGrid";
import PageTitle from "@/components/PageTitle";
import { getFolders } from "@/lib/folders";
import { getLinks } from "@/lib/links";

export async function generateMetadata({
  params,
}: PageProps<"/folder/[folderId]">): Promise<Metadata> {
  const { folderId } = await params;
  const folders = await getFolders();
  const folder = folders.find((folder) => folder.id === folderId);

  return { title: folder ? `${folder.name} | 한입 링크` : "한입 링크" };
}

async function FolderContent({
  params,
}: PageProps<"/folder/[folderId]">) {
  const { folderId } = await params;

  const folders = await getFolders();
  const folder = folders.find((folder) => folder.id === folderId);

  if (!folder) {
    notFound();
  }

  const links = await getLinks();

  return (
    <AppShell selectedFolderId={folderId}>
      <PageTitle>{folder.name}</PageTitle>
      <LinkGrid links={links.filter((link) => link.folderId === folderId)} />
    </AppShell>
  );
}

export default function FolderPage(props: PageProps<"/folder/[folderId]">) {
  return (
    <Suspense fallback={<AppShell />}>
      <FolderContent {...props} />
    </Suspense>
  );
}
