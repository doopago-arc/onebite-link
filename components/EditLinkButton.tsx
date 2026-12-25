"use client";

import { useRef } from "react";
import type { Folder, Link } from "@/lib/data";
import EditLinkModal from "./EditLinkModal";
import PencilIcon from "./PencilIcon";

type Props = {
  link: Link;
  folders: Folder[];
};

export default function EditLinkButton({ link, folders }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={`${link.title} 링크 수정`}
        onClick={() => dialogRef.current?.showModal()}
        className="link-action edit-button cursor-pointer rounded-full bg-[var(--bg)] p-2 text-[var(--text-sub)] shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
      >
        <PencilIcon />
      </button>
      <EditLinkModal ref={dialogRef} link={link} folders={folders} />
    </>
  );
}
