import type { Link } from "@/lib/data";
import LinkCard from "./LinkCard";

export default function LinkGrid({ links }: { links: Link[] }) {
  if (links.length === 0) {
    return (
      <p className="py-14 text-center text-[var(--text-sub)]">
        등록된 링크가 없습니다.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(17rem,100%),1fr))] gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} />
        </li>
      ))}
    </ul>
  );
}
