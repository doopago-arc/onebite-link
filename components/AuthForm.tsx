"use client";

import {
  startTransition,
  useActionState,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import AuthButton from "./AuthButton";
import Toast, { type Notice } from "./Toast";

type Props = {
  // 화면에 남는 경우에는 알림을 반환하고, 그 외에는 다른 페이지로 이동
  action: (formData: FormData) => Promise<Notice>;
  submitLabel: string;
  pendingLabel: string;
  children: React.ReactNode;
};

export default function AuthForm({
  action,
  submitLabel,
  pendingLabel,
  children,
}: Props) {
  const ref = useRef<HTMLFormElement>(null);
  const [error, formAction, pending] = useActionState(
    (_: Notice | null, formData: FormData) => action(formData),
    null,
  );
  const [filled, setFilled] = useState(false);
  // pending이 화면에 반영되기 전의 연속 제출까지 막기 위한 잠금
  const submittingRef = useRef(false);

  // 요청이 끝나면 잠금을 풂
  useLayoutEffect(() => {
    if (!pending) {
      submittingRef.current = false;
    }
  }, [pending]);

  // 페이지 상태가 보존되므로, 벗어날 때 입력값을 비움
  useLayoutEffect(() => {
    const form = ref.current;
    return () => {
      form?.reset();
      setFilled(false);
    };
  }, []);

  return (
    <>
      <Toast notice={error} />
      <form
        ref={ref}
        // 스크립트가 로드되기 전에 제출돼도 비밀번호가 주소창에 남지 않도록
        method="post"
        // 모든 칸을 입력해야 버튼을 누를 수 있음
        onInput={(event) => {
          const inputs = event.currentTarget.querySelectorAll("input");
          setFilled(Array.from(inputs).every((input) => input.value));
        }}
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
        {children}
        <AuthButton disabled={!filled || pending}>
          {pending ? pendingLabel : submitLabel}
        </AuthButton>
      </form>
    </>
  );
}
