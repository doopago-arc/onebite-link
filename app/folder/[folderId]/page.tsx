import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import LinkGrid from "@/components/LinkGrid";
import PageTitle from "@/components/PageTitle";
import { folders, links } from "@/lib/data";

export function generateStaticParams() {
  return folders.map((folder) => ({ folderId: folder.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/folder/[folderId]">): Promise<Metadata> {
  const { folderId } = await params;
  const folder = folders.find((folder) => folder.id === folderId);

  return { title: folder ? `${folder.name} | 한입 링크` : "한입 링크" };
}

export default async function FolderPage({
  params,
}: PageProps<"/folder/[folderId]">) {
  const { folderId } = await params;

  const folder = folders.find((folder) => folder.id === folderId);

  if (!folder) {
    notFound();
  }

  return (
    <AppShell selectedFolderId={folderId}>
      <PageTitle>{folder.name}</PageTitle>
      <LinkGrid links={links.filter((link) => link.folderId === folderId)} />
    </AppShell>
  );
}
