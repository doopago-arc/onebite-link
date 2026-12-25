import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import type { Folder } from "./data";

export async function getFolders(): Promise<Folder[]> {
  // 쿠키를 읽으므로 미리 렌더링하지 않고 요청마다 조회함
  const supabase = createClient(await cookies());
  const { data, error } = await supabase
    .from("folders")
    .select("id, name")
    // 만든 순서대로 나열
    .order("created_at")
    .order("id");

  if (error) {
    throw new Error(`폴더를 불러오지 못했습니다: ${error.message}`);
  }

  // DB의 id는 숫자지만 화면과 주소에서는 문자열로 다룸
  return data.map((folder) => ({ id: String(folder.id), name: folder.name }));
}
