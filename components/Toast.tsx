"use client";

import { useEffect, useLayoutEffect, useState } from "react";

export type Notice = { message: string; success?: boolean };

// 새 알림 객체가 전달될 때마다 화면 상단에 잠시 보여줌
export default function Toast({ notice }: { notice: Notice | null }) {
  const [dismissed, setDismissed] = useState<Notice | null>(null);
  const visible = notice !== null && notice !== dismissed;

  useEffect(() => {
    if (!visible) {
      return;
    }

    const timer = setTimeout(() => setDismissed(notice), 4000);
    return () => clearTimeout(timer);
  }, [notice, visible]);

  // 페이지 상태가 보존되므로, 벗어날 때 알림을 닫음
  useLayoutEffect(() => () => setDismissed(notice), [notice]);

  // 화면 낭독기가 읽을 수 있도록 알림 영역은 항상 렌더링
  return (
    <div
      role="alert"
      className="pointer-events-none fixed inset-x-0 top-4 z-20 flex justify-center px-6"
    >
      {visible && (
        <p
          className={`rounded-xl px-5 py-3 text-[14px] font-semibold text-[var(--on-accent)] shadow-lg ${
            notice.success ? "bg-[var(--success)]" : "bg-[var(--error)]"
          }`}
        >
          {notice.message}
        </p>
      )}
    </div>
  );
}
