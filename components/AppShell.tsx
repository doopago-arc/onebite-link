import { Suspense } from "react";
import CurrentAccount from "./CurrentAccount";
import Header from "./Header";
import Sidebar from "./Sidebar";

type Props = {
  // null은 ALL, 생략하면 아무것도 선택하지 않음
  selectedFolderId?: string | null;
  children?: React.ReactNode;
};

export default function AppShell({ selectedFolderId, children }: Props) {
  return (
    <>
      <Suspense fallback={null}>
        <CurrentAccount />
      </Suspense>
      <Header />
      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar selectedFolderId={selectedFolderId} />
        <main className="min-w-0 flex-1 px-6 pt-14 pb-14">
          <div className="mx-auto flex max-w-[680px] flex-col gap-12">
            {children}
          </div>
        </main>
      </div>
    </>
  );
}
