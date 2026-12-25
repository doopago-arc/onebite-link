import type { Link } from "@/lib/data";
import { getFolders } from "@/lib/folders";
import DeleteLinkButton from "./DeleteLinkButton";
import EditLinkButton from "./EditLinkButton";
import LinkCard from "./LinkCard";

export default async function LinkGrid({ links }: { links: Link[] }) {
  if (links.length === 0) {
    return (
      <p className="py-14 text-center text-[var(--text-sub)]">
        등록된 링크가 없습니다.
      </p>
    );
  }

  const folders = await getFolders();

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(17rem,100%),1fr))] gap-5">
      {links.map((link) => (
        <li key={link.id} className="link-item relative">
          <LinkCard link={link} />
          {/* 링크 안에는 버튼을 넣을 수 없어 카드 위에 겹쳐 배치 */}
          <div className="absolute top-3 right-3 flex gap-1">
            <EditLinkButton link={link} folders={folders} />
            <DeleteLinkButton link={link} />
          </div>
        </li>
      ))}
    </ul>
  );
}
