"use client";

import { useActionState } from "react";
import { deleteFolder } from "@/lib/actions";
import type { Folder } from "@/lib/data";
import Modal from "./Modal";

type Props = {
  ref: React.RefObject<HTMLDialogElement | null>;
  folder: Folder;
  // 지금 보고 있는 폴더를 지우면 ALL로 이동해야 함
  selected: boolean;
};

export default function DeleteFolderModal({ ref, folder, selected }: Props) {
  const [, formAction, pending] = useActionState(async () => {
    await deleteFolder(folder.id, selected);
    return null;
  }, null);

  return (
    <Modal ref={ref} title="폴더 삭제">
      <p className="break-words">
        &lsquo;{folder.name}&rsquo; 폴더를 정말 삭제할까요?
        <br />
        <span className="text-[14px] text-[var(--text-sub)]">
          폴더에 저장된 링크도 함께 삭제되며 되돌릴 수 없습니다.
        </span>
      </p>
      <form action={formAction} className="flex justify-end gap-2">
        <button
          type="button"
          autoFocus
          onClick={() => ref.current?.close()}
          className="button-secondary cursor-pointer rounded-full px-6 py-3 text-[17px] text-[var(--accent)]"
        >
          취소
        </button>
        <button
          type="submit"
          disabled={pending}
          className="button-danger cursor-pointer rounded-full bg-[var(--error)] px-6 py-3 text-[17px] text-[var(--on-accent)]"
        >
          삭제
        </button>
      </form>
    </Modal>
  );
}
