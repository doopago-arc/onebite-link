"use client";

import { useLayoutEffect, useRef } from "react";

type Props = {
  onInput?: React.InputEventHandler<HTMLFormElement>;
  // 생략하면 제출해도 아무것도 하지 않음
  onSubmit?: (formData: FormData) => void;
  children: React.ReactNode;
};

export default function AuthForm({ onInput, onSubmit, children }: Props) {
  const ref = useRef<HTMLFormElement>(null);

  // 페이지 상태가 보존되므로, 벗어날 때 입력값을 비움
  useLayoutEffect(() => {
    const form = ref.current;
    return () => form?.reset();
  }, []);

  return (
    <form
      ref={ref}
      // 스크립트가 로드되기 전에 제출돼도 비밀번호가 주소창에 남지 않도록
      method="post"
      onInput={onInput}
      // action으로 넘기면 실패해도 입력값이 초기화되므로 직접 호출
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.(new FormData(event.currentTarget));
      }}
      className="flex flex-col gap-5"
    >
      {children}
    </form>
  );
}
