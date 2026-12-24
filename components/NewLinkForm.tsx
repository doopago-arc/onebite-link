"use client";

import type { Folder } from "@/lib/data";
import FolderSelect from "./FolderSelect";
import SaveButton from "./SaveButton";
import UrlInput from "./UrlInput";

export default function NewLinkForm({ folders }: { folders: Folder[] }) {
  return (
    <form
      // 저장 기능은 아직 없으므로 새로고침만 막음
      onSubmit={(event) => event.preventDefault()}
      className="flex flex-col gap-5"
    >
      <UrlInput />
      <FolderSelect folders={folders} />
      <SaveButton />
    </form>
  );
}
