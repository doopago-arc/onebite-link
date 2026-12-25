"use client";

import { useEffect } from "react";
import { createClient } from "@/utils/supabase/client";

// 마지막으로 화면에 표시한 계정. 페이지를 이동해도 유지되고 새로고침하면 비워짐
let lastUserId: string | null = null;

// 계정이 바뀌면 페이지를 새로고침해 데이터와 입력 중이던 내용까지 처음부터 다시 불러옴
export default function AccountWatcher({ userId }: { userId: string }) {
  useEffect(() => {
    // 이 탭에서 로그아웃 후 다른 계정으로 로그인한 경우
    if (lastUserId && lastUserId !== userId) {
      window.location.reload();
      return;
    }
    lastUserId = userId;

    // 다른 탭에서 계정이 바뀌거나 로그아웃한 경우
    const supabase = createClient();
    const reloadIfChanged = (currentUserId: string | undefined) => {
      if (currentUserId !== userId) {
        window.location.reload();
      }
    };
    const checkAccount = async () => {
      if (document.visibilityState !== "visible") {
        return;
      }

      const { data, error } = await supabase.auth.getSession();

      // 통신 오류는 계정 변경이 아님
      if (!error) {
        reloadIfChanged(data.session?.user.id);
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      // INITIAL_SESSION은 세션 확인에 실패해도 비어 있을 수 있어 제외
      if (event !== "INITIAL_SESSION") {
        reloadIfChanged(session?.user.id);
      }
    });

    // 다른 탭이나 창에서 돌아왔을 때 확인
    checkAccount();
    window.addEventListener("focus", checkAccount);
    document.addEventListener("visibilitychange", checkAccount);

    return () => {
      subscription.unsubscribe();
      window.removeEventListener("focus", checkAccount);
      document.removeEventListener("visibilitychange", checkAccount);
    };
  }, [userId]);

  return null;
}
