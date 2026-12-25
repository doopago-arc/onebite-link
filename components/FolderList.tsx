import { getFolders } from "@/lib/folders";
import DeleteFolderButton from "./DeleteFolderButton";
import SidebarLink from "./SidebarLink";

type Props = {
  selectedFolderId?: string | null;
};

export default async function FolderList({ selectedFolderId }: Props) {
  const folders = await getFolders();

  return (
    <ul className="flex gap-1 md:flex-col">
      {folders.map((folder) => (
        <li key={folder.id} className="folder-item relative">
          <SidebarLink
            href={`/folder/${folder.id}`}
            active={selectedFolderId === folder.id}
          >
            {folder.name}
          </SidebarLink>
          <DeleteFolderButton
            folder={folder}
            selected={selectedFolderId === folder.id}
          />
        </li>
      ))}
    </ul>
  );
}
