import { connection } from "next/server";
import { folderStore } from "./folderStore";

export async function getFolders() {
  // 폴더는 실행 중에 바뀌므로 미리 렌더링하지 않고 요청마다 읽음
  await connection();

  return [...folderStore];
}
