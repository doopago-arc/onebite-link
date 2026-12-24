import { folders } from "@/lib/data";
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
      <Header />
      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar folders={folders} selectedFolderId={selectedFolderId} />
        <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </>
  );
}
