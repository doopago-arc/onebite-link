import type { Link } from "@/lib/data";
import LinkThumbnail from "./LinkThumbnail";

export default function LinkCard({ link }: { link: Link }) {
  const domain = new URL(link.url).hostname.replace(/^www\./, "");

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card flex h-full flex-col items-start gap-3 rounded-xl bg-[var(--bg-card)] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
    >
      {link.thumbnail && <LinkThumbnail src={link.thumbnail} />}
      <h2
        className={`${link.thumbnail ? "" : "pr-14"} max-w-full line-clamp-2 wrap-anywhere text-[24px] leading-[1.2] font-semibold tracking-[-0.3px]`}
      >
        {link.title}
      </h2>
      <p className="line-clamp-2 text-[14px] leading-[1.4] text-[var(--text-sub)]">
        {link.description}
      </p>
      <span className="mt-auto max-w-full truncate card-badge rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-[13px]">
        {domain}
      </span>
    </a>
  );
}
