"use client";

import { useActionState, useId } from "react";
import { createFolder } from "@/lib/actions";
import FolderNameInput from "./FolderNameInput";
import SaveButton from "./SaveButton";

export default function NewFolderModal({
  ref,
}: {
  ref: React.RefObject<HTMLDialogElement | null>;
}) {
  const titleId = useId();
  const [, formAction, pending] = useActionState(
    async (_: null, formData: FormData) => {
      await createFolder(formData);
      ref.current?.close();
      return null;
    },
    null,
  );

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      // 닫을 때 입력하던 이름을 비움
      onClose={(event) => event.currentTarget.querySelector("form")?.reset()}
      className="m-auto w-[calc(100%-48px)] max-w-[400px] rounded-xl bg-[var(--bg)] p-6 text-[var(--text)] backdrop:bg-black/40"
    >
      <form action={formAction} className="flex flex-col gap-5">
        <h2
          id={titleId}
          className="text-[24px] leading-[1.2] font-semibold tracking-[-0.3px]"
        >
          새 폴더
        </h2>
        <FolderNameInput />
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
    </dialog>
  );
}
