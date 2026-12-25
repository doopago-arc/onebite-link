import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import type { Link } from "./data";

export async function getLinks(): Promise<Link[]> {
  // 쿠키를 읽으므로 미리 렌더링하지 않고 요청마다 조회함
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("links")
    .select("id, folder_id, url, title, description, thumbnail_url")
    // 추가한 순서대로 나열
    .order("created_at")
    .order("id");

  if (error) {
    throw new Error(`링크를 불러오지 못했습니다: ${error.message}`);
  }

  return data.map((link) => ({
    id: String(link.id),
    // 폴더가 삭제된 링크는 folder_id가 null
    folderId: String(link.folder_id ?? ""),
    url: link.url,
    title: link.title ?? "",
    description: link.description ?? "",
    thumbnail: link.thumbnail_url ?? "",
  }));
}
