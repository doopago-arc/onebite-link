"use client";

import {
  startTransition,
  useActionState,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { signUp } from "@/lib/actions";
import AuthButton from "./AuthButton";
import AuthForm from "./AuthForm";
import AuthInput from "./AuthInput";
import Toast, { type Notice } from "./Toast";

async function submit(_: Notice | null, formData: FormData) {
  if (formData.get("password") !== formData.get("passwordConfirm")) {
    return { message: "비밀번호가 일치하지 않습니다." };
  }

  return signUp(formData);
}

export default function SignupForm() {
  const [error, formAction, pending] = useActionState(submit, null);
  const [filled, setFilled] = useState(false);
  // pending이 화면에 반영되기 전의 연속 제출까지 막기 위한 잠금
  const submittingRef = useRef(false);

  // 가입 요청이 끝나면 잠금을 풂
  useLayoutEffect(() => {
    if (!pending) {
      submittingRef.current = false;
    }
  }, [pending]);

  // 페이지를 벗어나면 AuthForm이 입력값을 비우므로 버튼도 다시 비활성화
  useLayoutEffect(() => () => setFilled(false), []);

  return (
    <>
      <Toast notice={error} />
      <AuthForm
        onInput={(event) => {
          const formData = new FormData(event.currentTarget);
          setFilled(
            ["email", "password", "passwordConfirm"].every((name) =>
              formData.get(name),
            ),
          );
        }}
        onSubmit={(formData) => {
          if (submittingRef.current) {
            return;
          }

          submittingRef.current = true;
          startTransition(() => formAction(formData));
        }}
      >
        <AuthInput
          label="이메일"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
        />
        <AuthInput
          label="비밀번호"
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder="비밀번호"
        />
        <AuthInput
          label="비밀번호 확인"
          type="password"
          name="passwordConfirm"
          autoComplete="new-password"
          placeholder="비밀번호를 한 번 더 입력"
        />
        <AuthButton disabled={!filled || pending}>
          {pending ? "가입 중…" : "회원가입"}
        </AuthButton>
      </AuthForm>
    </>
  );
}
