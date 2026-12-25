import { folders, type Folder } from "./data";

// DB가 없으므로 서버 메모리에 보관 (서버를 재시작하면 초기화됨)
const globalStore = globalThis as typeof globalThis & {
  folderStore?: Folder[];
};

export const folderStore = (globalStore.folderStore ??= [...folders]);
