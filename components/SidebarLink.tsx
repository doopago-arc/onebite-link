import Link from "next/link";

type Props = {
  href: string;
  active: boolean;
  children: React.ReactNode;
};

export default function SidebarLink({ href, active, children }: Props) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`block rounded-[10px] px-3 py-2 text-[14px] whitespace-nowrap ${
        active ? "bg-[var(--divider)] font-semibold" : "nav-item"
      }`}
    >
      {children}
    </Link>
  );
}
