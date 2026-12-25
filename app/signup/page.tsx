import type { Metadata } from "next";
import AuthButton from "@/components/AuthButton";
import AuthForm from "@/components/AuthForm";
import AuthInput from "@/components/AuthInput";
import AuthLayout from "@/components/AuthLayout";
import AuthSwitchLink from "@/components/AuthSwitchLink";

export const metadata: Metadata = {
  title: "회원가입 | 한입 링크",
};

export default function SignupPage() {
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
          <AuthButton>회원가입</AuthButton>
        </AuthForm>
        <AuthSwitchLink message="이미 계정이 있으신가요?" href="/login">
          로그인
        </AuthSwitchLink>
      </div>
    </AuthLayout>
  );
}
