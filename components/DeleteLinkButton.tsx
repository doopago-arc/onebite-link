"use client";

import { useRef } from "react";
import type { Link } from "@/lib/data";
import DeleteLinkModal from "./DeleteLinkModal";
import TrashIcon from "./TrashIcon";

export default function DeleteLinkButton({ link }: { link: Link }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={`${link.title} 링크 삭제`}
        onClick={() => dialogRef.current?.showModal()}
        className="link-action delete-button cursor-pointer rounded-full bg-[var(--bg)] p-2 text-[var(--text-sub)] shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
      >
        <TrashIcon />
      </button>
      <DeleteLinkModal ref={dialogRef} link={link} />
    </>
  );
}
