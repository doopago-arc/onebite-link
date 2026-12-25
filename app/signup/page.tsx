import type { Metadata } from "next";
import AuthLayout from "@/components/AuthLayout";
import AuthSwitchLink from "@/components/AuthSwitchLink";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "회원가입",
  description: "가입하고 자주 보는 링크를 폴더로 정리해 보세요.",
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
