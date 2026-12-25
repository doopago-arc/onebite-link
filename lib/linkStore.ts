import { links, type Link } from "./data";

// DB가 없으므로 서버 메모리에 보관 (서버를 재시작하면 초기화됨)
const globalStore = globalThis as typeof globalThis & {
  linkStore?: Link[];
};

export const linkStore = (globalStore.linkStore ??= [...links]);
