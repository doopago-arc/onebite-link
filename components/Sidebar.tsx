import { Suspense } from "react";
import FolderList from "./FolderList";
import SidebarLink from "./SidebarLink";

type Props = {
  selectedFolderId?: string | null;
};

export default function Sidebar({ selectedFolderId }: Props) {
  return (
    <aside className="shrink-0 border-b border-[var(--divider)] bg-[var(--bg-card)] px-4 py-3 md:w-60 md:border-r md:border-b-0 md:py-8">
      <nav
        aria-label="폴더"
        className="flex gap-1 overflow-x-auto md:sticky md:top-20 md:flex-col"
      >
        <SidebarLink href="/" active={selectedFolderId === null}>
          ALL
        </SidebarLink>
        <Suspense fallback={null}>
          <FolderList selectedFolderId={selectedFolderId} />
        </Suspense>
      </nav>
    </aside>
  );
}
