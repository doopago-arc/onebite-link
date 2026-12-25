import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { RECOVERY_COOKIE } from "@/lib/recovery";
import { createClient } from "@/utils/supabase/server";

// 메일의 재설정 링크가 도착하는 곳. 코드를 세션으로 바꾼 뒤 재설정 페이지로 이동
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      cookieStore.set(RECOVERY_COOKIE, data.user.id, {
        httpOnly: true,
        sameSite: "lax",
        secure: request.nextUrl.protocol === "https:",
        maxAge: 60 * 10,
      });
      redirect("/reset-password");
    }
  }

  // 만료됐거나 이미 사용한 링크, 또는 요청한 브라우저가 아닌 경우
  redirect("/forgot-password?error=invalid-link");
}
