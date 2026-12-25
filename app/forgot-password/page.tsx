import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import AuthInput from "@/components/AuthInput";
import AuthLayout from "@/components/AuthLayout";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import { requestPasswordReset } from "@/lib/actions";

export const metadata: Metadata = {
  title: "비밀번호 찾기",
  description: "가입한 이메일로 비밀번호 재설정 링크를 받으세요.",
};

async function LinkError({
  searchParams,
}: Pick<PageProps<"/forgot-password">, "searchParams">) {
  const { error } = await searchParams;

  if (error !== "invalid-link") {
    return null;
  }

  return (
    <p role="alert" className="text-center text-[14px] text-[var(--error)]">
      사용할 수 없는 링크입니다. 링크를 다시 발송한 뒤, 발송을 요청한
      브라우저에서 열어 주세요.
    </p>
  );
}

export default function ForgotPasswordPage({
  searchParams,
}: PageProps<"/forgot-password">) {
  return (
    <AuthLayout>
      <div className="flex flex-col gap-5">
        <Suspense fallback={null}>
          <LinkError searchParams={searchParams} />
        </Suspense>
        <AuthForm
          action={requestPasswordReset}
          submitLabel="비밀번호 리셋 링크 발송"
          pendingLabel="발송 중…"
        >
          <AuthInput
            label="이메일"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
        </AuthForm>
        <AuthSwitchLink message="비밀번호가 기억나셨나요?" href="/login">
          로그인
        </AuthSwitchLink>
      </div>
    </AuthLayout>
  );
}
