"use client";

import { useLayoutEffect, useRef } from "react";
import NewFolderModal from "./NewFolderModal";

export default function NewFolderButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // 다른 페이지로 이동하면 화면이 보존되므로 모달은 닫아둠
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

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
