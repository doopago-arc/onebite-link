import Link from "next/link";
import NewFolderButton from "./NewFolderButton";
import NewLinkButton from "./NewLinkButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-12 shrink-0 items-center justify-between border-b border-[var(--divider)] bg-[var(--bg-nav)] px-6 backdrop-blur-[20px] backdrop-saturate-[1.8]">
      <Link href="/" className="text-[17px] font-semibold tracking-[-0.3px]">
        한입 링크
      </Link>
      <div className="flex items-center gap-2">
        <NewFolderButton />
        <NewLinkButton />
      </div>
    </header>
  );
}
