"use client";

import { useRef } from "react";
import type { Folder } from "@/lib/data";
import EditFolderModal from "./EditFolderModal";
import PencilIcon from "./PencilIcon";

export default function EditFolderButton({ folder }: { folder: Folder }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={`${folder.name} 폴더 수정`}
        onClick={() => dialogRef.current?.showModal()}
        className="folder-action edit-button cursor-pointer rounded-md p-1.5 text-[var(--text-sub)]"
      >
        <PencilIcon />
      </button>
      <EditFolderModal ref={dialogRef} folder={folder} />
    </>
  );
}
