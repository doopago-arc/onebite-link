import type { Metadata } from "next";
import AuthButton from "@/components/AuthButton";
import AuthForm from "@/components/AuthForm";
import AuthInput from "@/components/AuthInput";
import AuthLayout from "@/components/AuthLayout";
import AuthSwitchLink from "@/components/AuthSwitchLink";

export const metadata: Metadata = {
  title: "로그인 | 한입 링크",
};

export default function LoginPage() {
  return (
    <AuthLayout>
      <div className="flex flex-col gap-5">
        <AuthForm>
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
          <AuthButton>로그인</AuthButton>
        </AuthForm>
        <AuthSwitchLink message="계정이 없으신가요?" href="/signup">
          회원가입
        </AuthSwitchLink>
      </div>
    </AuthLayout>
  );
}
