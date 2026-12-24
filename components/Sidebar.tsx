import type { Folder } from "@/lib/data";
import FolderList from "./FolderList";
import SidebarLink from "./SidebarLink";

type Props = {
  folders: Folder[];
  selectedFolderId?: string | null;
};

export default function Sidebar({ folders, selectedFolderId }: Props) {
  return (
    <aside className="shrink-0 border-b border-foreground/10 p-3 md:w-60 md:border-r md:border-b-0">
      <nav aria-label="폴더" className="flex gap-1 overflow-x-auto md:flex-col">
        <SidebarLink href="/" active={selectedFolderId === null}>
          ALL
        </SidebarLink>
        <FolderList folders={folders} selectedFolderId={selectedFolderId} />
      </nav>
    </aside>
  );
}
