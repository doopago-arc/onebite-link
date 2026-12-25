"use client";

import { useRef } from "react";
import type { Folder } from "@/lib/data";
import DeleteFolderModal from "./DeleteFolderModal";
import TrashIcon from "./TrashIcon";

type Props = {
  folder: Folder;
  selected: boolean;
};

export default function DeleteFolderButton({ folder, selected }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={`${folder.name} 폴더 삭제`}
        onClick={() => dialogRef.current?.showModal()}
        className="delete-button absolute top-1/2 right-1 -translate-y-1/2 cursor-pointer rounded-md p-1.5 text-[var(--text-sub)]"
      >
        <TrashIcon />
      </button>
      <DeleteFolderModal ref={dialogRef} folder={folder} selected={selected} />
    </>
  );
}
