"use client";

import { useActionState, useRef } from "react";
import { createFolder } from "@/lib/actions";
import FolderNameInput from "./FolderNameInput";
import Modal from "./Modal";
import SaveButton from "./SaveButton";

export default function NewFolderModal({
  ref,
}: {
  ref: React.RefObject<HTMLDialogElement | null>;
}) {
  // pending이 화면에 반영되기 전의 연속 제출까지 막기 위한 잠금
  const submittingRef = useRef(false);
  const [, formAction, pending] = useActionState(
    async (_: null, formData: FormData) => {
      try {
        await createFolder(formData);
        ref.current?.close();
      } finally {
        submittingRef.current = false;
      }
      return null;
    },
    null,
  );

  return (
    <Modal
      ref={ref}
      title="새 폴더"
      // 닫을 때 입력하던 이름을 비움
      onClose={(event) => event.currentTarget.querySelector("form")?.reset()}
    >
      <form
        action={formAction}
        onSubmit={(event) => {
          if (submittingRef.current) {
            event.preventDefault();
            return;
          }
          submittingRef.current = true;
        }}
        className="flex flex-col gap-5"
      >
        <FolderNameInput />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="button-secondary cursor-pointer rounded-full px-6 py-3 text-[17px] text-[var(--accent)]"
          >
            취소
          </button>
          <SaveButton disabled={pending}>
            {pending ? "저장 중…" : "저장"}
          </SaveButton>
        </div>
      </form>
    </Modal>
  );
}
