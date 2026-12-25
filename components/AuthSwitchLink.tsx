import Link from "next/link";

type Props = {
  message: string;
  href: string;
  children: React.ReactNode;
};

export default function AuthSwitchLink({ message, href, children }: Props) {
  return (
    <p className="text-center text-[14px] text-[var(--text-sub)]">
      {message}{" "}
      <Link href={href} className="text-link text-[var(--accent)]">
        {children}
      </Link>
    </p>
  );
}
