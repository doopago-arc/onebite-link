"use client";

import { updatePassword } from "@/lib/actions";
import AuthForm from "./AuthForm";
import AuthInput from "./AuthInput";

// 비밀번호가 다르면 서버에 요청하지 않음
async function submit(formData: FormData) {
  if (formData.get("password") !== formData.get("passwordConfirm")) {
    return { message: "비밀번호가 일치하지 않습니다." };
  }

  return updatePassword(formData);
}

export default function ResetPasswordForm() {
  return (
    <AuthForm action={submit} submitLabel="비밀번호 변경" pendingLabel="변경 중…">
      <AuthInput
        label="새 비밀번호"
        type="password"
        name="password"
        autoComplete="new-password"
        placeholder="새 비밀번호"
      />
      <AuthInput
        label="새 비밀번호 확인"
        type="password"
        name="passwordConfirm"
        autoComplete="new-password"
        placeholder="비밀번호를 한 번 더 입력"
      />
    </AuthForm>
  );
}
