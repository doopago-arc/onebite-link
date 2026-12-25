import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import AuthInput from "@/components/AuthInput";
import AuthLayout from "@/components/AuthLayout";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import KakaoLoginButton from "@/components/KakaoLoginButton";
import { signIn } from "@/lib/actions";

export const metadata: Metadata = {
  title: "로그인",
  description: "로그인하고 저장해 둔 링크를 확인하세요.",
};

async function KakaoError({
  searchParams,
}: Pick<PageProps<"/login">, "searchParams">) {
  const { error } = await searchParams;

  if (error !== "kakao") {
    return null;
  }

  return (
    <p role="alert" className="text-center text-[14px] text-[var(--error)]">
      카카오 로그인에 실패했습니다. 다시 시도해 주세요.
    </p>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <AuthLayout>
      <div className="flex flex-col gap-5">
        <Suspense fallback={null}>
          <KakaoError searchParams={searchParams} />
        </Suspense>
        <AuthForm action={signIn} submitLabel="로그인" pendingLabel="로그인 중…">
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
            autoComplete="current-password"
            placeholder="비밀번호"
          />
        </AuthForm>
        <KakaoLoginButton />
        <div className="flex flex-col gap-2">
          <AuthSwitchLink
            message="비밀번호를 잊으셨나요?"
            href="/forgot-password"
          >
            비밀번호 찾기
          </AuthSwitchLink>
          <AuthSwitchLink message="계정이 없으신가요?" href="/signup">
            회원가입
          </AuthSwitchLink>
        </div>
      </div>
    </AuthLayout>
  );
}
