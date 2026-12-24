import Link from "next/link";
import NewLinkButton from "./NewLinkButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-foreground/10 bg-background px-4 sm:px-6">
      <Link href="/" className="text-xl font-bold tracking-tight">
        한입 링크
      </Link>
      <NewLinkButton />
    </header>
  );
}
