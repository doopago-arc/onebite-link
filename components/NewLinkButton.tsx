import Link from "next/link";

export default function NewLinkButton() {
  return (
    <Link
      href="/new"
      className="button-primary rounded-full bg-[var(--accent)] px-4 py-1 text-[14px] text-[var(--on-accent)]"
    >
      + 새 링크
    </Link>
  );
}
