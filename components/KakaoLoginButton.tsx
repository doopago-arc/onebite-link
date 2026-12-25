"use client";

import Image from "next/image";
import { useActionState, useEffect } from "react";
import { signInWithKakao } from "@/lib/actions";
import Toast from "./Toast";

export default function KakaoLoginButton() {
  const [error, formAction, pending] = useActionState(signInWithKakao, null);

  // 카카오 화면에서 뒤로 가기로 돌아오면 버튼이 잠긴 채 복원될 수 있어 새로 불러옴
  useEffect(() => {
    const reload = (event: PageTransitionEvent) => {
      if (event.persisted) {
        window.location.reload();
      }
    };

    window.addEventListener("pageshow", reload);
    return () => window.removeEventListener("pageshow", reload);
  }, []);

  return (
    <>
      <Toast notice={error} />
      <form action={formAction}>
        <button
          type="submit"
          disabled={pending}
          className="block w-full cursor-pointer disabled:cursor-default disabled:opacity-50"
        >
          <Image
            src="/kakao_login_large_wide.png"
            alt="카카오 로그인"
            width={600}
            height={90}
            sizes="360px"
            loading="eager"
            className="h-auto w-full"
          />
        </button>
      </form>
    </>
  );
}
