"use client";

import { useActionState } from "react";
import { renameFolder } from "@/lib/actions";
import type { Folder } from "@/lib/data";
import FolderNameInput from "./FolderNameInput";
import Modal from "./Modal";
import SaveButton from "./SaveButton";

type Props = {
  ref: React.RefObject<HTMLDialogElement | null>;
  folder: Folder;
};

export default function EditFolderModal({ ref, folder }: Props) {
  const [, formAction, pending] = useActionState(
    async (_: null, formData: FormData) => {
      await renameFolder(folder.id, formData);
      ref.current?.close();
      return null;
    },
    null,
  );

  return (
    <Modal
      ref={ref}
      title="폴더 수정"
      // 닫을 때 입력하던 이름을 원래대로 되돌림
      onClose={(event) => event.currentTarget.querySelector("form")?.reset()}
    >
      <form action={formAction} className="flex flex-col gap-5">
        <FolderNameInput defaultValue={folder.name} />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="button-secondary cursor-pointer rounded-full px-6 py-3 text-[17px] text-[var(--accent)]"
          >
            취소
          </button>
          <SaveButton disabled={pending} />
        </div>
      </form>
    </Modal>
  );
}
