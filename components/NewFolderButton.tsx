"use client";

import { useRef } from "react";
import NewFolderModal from "./NewFolderModal";

export default function NewFolderButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="button-secondary cursor-pointer rounded-full px-3 py-1 text-[14px] text-[var(--accent)]"
      >
        + 새 폴더
      </button>
      <NewFolderModal ref={dialogRef} />
    </>
  );
}
