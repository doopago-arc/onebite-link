import type { Metadata } from "next";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import AuthLayout from "@/components/AuthLayout";
import ResetPasswordForm from "@/components/ResetPasswordForm";
import { RECOVERY_COOKIE } from "@/lib/recovery";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "비밀번호 재설정",
  description: "새 비밀번호를 설정하세요.",
};

// 재설정 링크를 거쳐 온 사용자에게만 폼을 보여줌
async function RecoveryForm() {
  const cookieStore = await cookies();
  await io();
  const { data } = await createClient(cookieStore).auth.getClaims();
  const userId = data?.claims.sub;

  if (!userId || cookieStore.get(RECOVERY_COOKIE)?.value !== userId) {
    redirect("/forgot-password?error=invalid-link");
  }

  return <ResetPasswordForm />;
}

export default function ResetPasswordPage() {
  return (
    <AuthLayout>
      <Suspense fallback={null}>
        <RecoveryForm />
      </Suspense>
    </AuthLayout>
  );
}
