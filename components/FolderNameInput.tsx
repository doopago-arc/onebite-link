export default function FolderNameInput({
  defaultValue,
}: {
  defaultValue?: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-[14px] font-semibold">
      폴더 이름
      <input
        type="text"
        name="name"
        defaultValue={defaultValue}
        required
        maxLength={20}
        // 공백만 입력하는 것은 막음
        pattern=".*\S.*"
        autoComplete="off"
        autoFocus
        placeholder="폴더 이름을 입력하세요"
        className="field rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] font-normal"
      />
    </label>
  );
}
