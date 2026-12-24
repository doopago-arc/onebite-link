import AppShell from "@/components/AppShell";
import LinkGrid from "@/components/LinkGrid";
import PageTitle from "@/components/PageTitle";
import { links } from "@/lib/data";

export default function Home() {
  return (
    <AppShell selectedFolderId={null}>
      <PageTitle>모든 링크</PageTitle>
      <LinkGrid links={links} />
    </AppShell>
  );
}
