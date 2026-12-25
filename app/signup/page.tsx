import type { Metadata } from "next";
import AuthLayout from "@/components/AuthLayout";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "회원가입 | 한입 링크",
};

export default function SignupPage() {
  return (
    <AuthLayout>
      <div className="flex flex-col gap-5">
        <SignupForm />
        <AuthSwitchLink message="이미 계정이 있으신가요?" href="/login">
          로그인
        </AuthSwitchLink>
      </div>
    </AuthLayout>
  );
}
