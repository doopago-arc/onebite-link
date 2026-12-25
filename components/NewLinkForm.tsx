"use client";

import { startTransition, useActionState, useLayoutEffect, useRef } from "react";
import { createLink } from "@/lib/actions";
import type { Folder } from "@/lib/data";
import FolderSelect from "./FolderSelect";
import SaveButton from "./SaveButton";
import UrlInput from "./UrlInput";

export default function NewLinkForm({ folders }: { folders: Folder[] }) {
  const ref = useRef<HTMLFormElement>(null);
  const [error, formAction, pending] = useActionState(createLink, null);
  // pending이 화면에 반영되기 전의 연속 제출까지 막기 위한 잠금
  const submittingRef = useRef(false);

  // 저장이 끝나면 잠금을 풂
  useLayoutEffect(() => {
    if (!pending) {
      submittingRef.current = false;
    }
  }, [pending]);

  // 페이지 상태가 보존되므로, 벗어날 때 입력값을 비움
  useLayoutEffect(() => {
    const form = ref.current;
    return () => form?.reset();
  }, []);

  return (
    <form
      ref={ref}
      // action으로 넘기면 실패해도 입력값이 초기화되므로 직접 호출
      onSubmit={(event) => {
        event.preventDefault();

        if (submittingRef.current) {
          return;
        }

        submittingRef.current = true;
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className="flex flex-col gap-5"
    >
      <UrlInput />
      <FolderSelect folders={folders} />
      {error && (
        <p role="alert" className="text-[14px] text-[var(--error)]">
          {error}
        </p>
      )}
      <SaveButton disabled={pending}>
        {pending ? "확인 중…" : "확인"}
      </SaveButton>
    </form>
  );
}
