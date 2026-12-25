import { io } from "next/cache";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import type { Link } from "./data";

export async function getLinks(): Promise<Link[]> {
  // 쿠키를 읽으므로 미리 렌더링하지 않고 요청마다 조회함
  const cookieStore = await cookies();
  // Supabase 클라이언트는 만들어지자마자 세션 만료를 확인하며 현재 시각을 읽으므로,
  // 그 전에 미리 렌더링에서 제외해야 함
  await io();
  const supabase = createClient(cookieStore);
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims.sub;

  // 로그인하지 않았으면 보여줄 데이터가 없음
  if (!userId) {
    return [];
  }

  const { data, error } = await supabase
    .from("links")
    .select("id, folder_id, url, title, description, thumbnail_url")
    // 현재 로그인한 사용자의 데이터만 조회
    .eq("user_id", userId)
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
