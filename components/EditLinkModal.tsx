"use client";

import { useActionState } from "react";
import { updateLink } from "@/lib/actions";
import type { Folder, Link } from "@/lib/data";
import FolderSelect from "./FolderSelect";
import Modal from "./Modal";
import SaveButton from "./SaveButton";

type Props = {
  ref: React.RefObject<HTMLDialogElement | null>;
  link: Link;
  folders: Folder[];
};

export default function EditLinkModal({ ref, link, folders }: Props) {
  const [, formAction, pending] = useActionState(
    async (_: null, formData: FormData) => {
      await updateLink(link.id, formData);
      ref.current?.close();
      return null;
    },
    null,
  );

  return (
    <Modal
      ref={ref}
      title="링크 수정"
      // 닫을 때 입력하던 내용을 원래대로 되돌림
      onClose={(event) => event.currentTarget.querySelector("form")?.reset()}
    >
      <form action={formAction} className="flex flex-col gap-5">
        {/* 셀렉트는 defaultValue가 바뀌어도 반영되지 않아 새로 만듦 */}
        <FolderSelect
          key={link.folderId}
          folders={folders}
          defaultValue={link.folderId}
        />
        <label className="flex flex-col gap-2 text-[14px] font-semibold">
          제목
          <input
            type="text"
            name="title"
            defaultValue={link.title}
            required
            // 공백만 입력하는 것은 막음
            pattern=".*\S.*"
            autoComplete="off"
            className="field rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] font-normal"
          />
        </label>
        <label className="flex flex-col gap-2 text-[14px] font-semibold">
          설명
          <textarea
            name="description"
            defaultValue={link.description}
            rows={3}
            className="field resize-none rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] font-normal"
          />
        </label>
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
