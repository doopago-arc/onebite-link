import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
import AuthInput from "@/components/AuthInput";
import AuthLayout from "@/components/AuthLayout";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import { signIn } from "@/lib/actions";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <AuthLayout>
      <div className="flex flex-col gap-5">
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
