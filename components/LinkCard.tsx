import type { Link } from "@/lib/data";

export default function LinkCard({ link }: { link: Link }) {
  const domain = new URL(link.url).hostname.replace(/^www\./, "");

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col overflow-hidden rounded-xl border border-foreground/10 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div
        aria-hidden
        className="flex h-32 items-center justify-center bg-foreground/5 text-4xl font-bold text-foreground/30 uppercase"
      >
        {domain[0]}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="truncate font-semibold">{link.title}</h2>
        <p className="line-clamp-2 text-sm text-foreground/60">
          {link.description}
        </p>
        <span className="mt-auto truncate pt-2 text-xs text-foreground/40">
          {domain}
        </span>
      </div>
    </a>
  );
}
