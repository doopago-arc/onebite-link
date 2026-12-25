import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

// 카카오 로그인 후 도착하는 곳. 코드를 세션으로 바꾼 뒤 인덱스 페이지로 이동
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      redirect("/");
    }
  }

  // 동의를 취소했거나 로그인에 실패한 경우
  redirect("/login?error=kakao");
}
