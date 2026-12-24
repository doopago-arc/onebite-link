import AppShell from "@/components/AppShell";
import LinkGrid from "@/components/LinkGrid";
import { links } from "@/lib/data";

export default function Home() {
  return (
    <AppShell selectedFolderId={null}>
      <LinkGrid links={links} />
    </AppShell>
  );
}
