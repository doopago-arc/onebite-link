import type { Folder } from "@/lib/data";
import SidebarLink from "./SidebarLink";

type Props = {
  folders: Folder[];
  selectedFolderId?: string | null;
};

export default function FolderList({ folders, selectedFolderId }: Props) {
  return (
    <ul className="flex gap-1 md:flex-col">
      {folders.map((folder) => (
        <li key={folder.id}>
          <SidebarLink
            href={`/folder/${folder.id}`}
            active={selectedFolderId === folder.id}
          >
            {folder.name}
          </SidebarLink>
        </li>
      ))}
    </ul>
  );
}
