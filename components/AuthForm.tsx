"use client";

import { useLayoutEffect, useRef } from "react";

export default function AuthForm({ children }: { children: React.ReactNode }) {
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
      // 로그인·회원가입 기능은 아직 없으므로 제출을 막음
      onSubmit={(event) => event.preventDefault()}
      className="flex flex-col gap-5"
    >
      {children}
    </form>
  );
}
