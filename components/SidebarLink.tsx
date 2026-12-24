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
      className={`block rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors ${
        active ? "bg-foreground/10 font-semibold" : "hover:bg-foreground/5"
      }`}
    >
      {children}
    </Link>
  );
}
