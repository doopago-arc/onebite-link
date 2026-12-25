import { connection } from "next/server";
import { linkStore } from "./linkStore";

export async function getLinks() {
  // 링크는 폴더와 함께 삭제되므로 요청마다 읽음
  await connection();

  return [...linkStore];
}
