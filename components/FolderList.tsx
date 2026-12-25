import { getFolders } from "@/lib/folders";
import DeleteFolderButton from "./DeleteFolderButton";
import EditFolderButton from "./EditFolderButton";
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
          <div className="absolute top-1/2 right-1 flex -translate-y-1/2">
            <EditFolderButton folder={folder} />
            <DeleteFolderButton
              folder={folder}
              selected={selectedFolderId === folder.id}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
