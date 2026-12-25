"use client";

import { useActionState } from "react";
import { deleteLink } from "@/lib/actions";
import type { Link } from "@/lib/data";
import Modal from "./Modal";

type Props = {
  ref: React.RefObject<HTMLDialogElement | null>;
  link: Link;
};

export default function DeleteLinkModal({ ref, link }: Props) {
  const [, formAction, pending] = useActionState(async () => {
    await deleteLink(link.id);
    return null;
  }, null);

  return (
    <Modal ref={ref} title="링크 삭제">
      <p className="wrap-anywhere">
        &lsquo;{link.title}&rsquo; 링크를 정말 삭제할까요?
        <br />
        <span className="text-[14px] text-[var(--text-sub)]">
          삭제한 링크는 되돌릴 수 없습니다.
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
