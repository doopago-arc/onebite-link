import type { Folder } from "@/lib/data";

type Props = {
  folders: Folder[];
  defaultValue?: string;
};

export default function FolderSelect({ folders, defaultValue = "" }: Props) {
  return (
    <label className="flex flex-col gap-2 text-[14px] font-semibold">
      폴더
      <span className="relative flex flex-col">
        <select
          name="folderId"
          required
          defaultValue={defaultValue}
          className="field cursor-pointer appearance-none rounded-[10px] border border-[var(--border)] bg-[var(--bg)] py-3 pr-11 pl-4 text-[17px] font-normal"
        >
          <option value="" disabled>
            폴더를 선택하세요
          </option>
          {folders.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 12 8"
          className="pointer-events-none absolute top-1/2 right-4 h-2 w-3 -translate-y-1/2 fill-none stroke-[var(--text-sub)] stroke-[1.5]"
        >
          <path d="M1 1.5 6 6.5 11 1.5" />
        </svg>
      </span>
    </label>
  );
}
