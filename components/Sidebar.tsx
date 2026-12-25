import Link from "next/link";
import { Suspense } from "react";
import FolderList from "./FolderList";
import LogoutButton from "./LogoutButton";
import SidebarLink from "./SidebarLink";

type Props = {
  selectedFolderId?: string | null;
};

export default function Sidebar({ selectedFolderId }: Props) {
  return (
    <aside className="shrink-0 border-b border-[var(--divider)] bg-[var(--bg-card)] px-4 py-3 md:w-60 md:border-r md:border-b-0 md:py-8">
      {/* 넓은 화면에서는 화면 높이를 채워 로그아웃 버튼이 항상 맨 아래에 보이도록 함 */}
      <div className="flex items-center gap-1 md:sticky md:top-20 md:h-[calc(100dvh-7rem)] md:flex-col md:items-stretch">
        <nav
          aria-label="폴더"
          className="flex min-w-0 flex-1 gap-1 overflow-x-auto md:min-h-0 md:flex-col md:overflow-y-auto"
        >
          <SidebarLink href="/" active={selectedFolderId === null}>
            ALL
          </SidebarLink>
          <Suspense fallback={null}>
            <FolderList selectedFolderId={selectedFolderId} />
          </Suspense>
        </nav>
        <div className="flex shrink-0 flex-col">
          <LogoutButton />
          <Link
            href="/privacy"
            className="text-link px-3 py-1 text-[12px] whitespace-nowrap text-[var(--text-sub)]"
          >
            개인정보 처리방침
          </Link>
        </div>
      </div>
    </aside>
  );
}
