export default function UrlInput() {
  return (
    <label className="flex flex-col gap-2 text-[14px] font-semibold">
      링크
      <input
        type="url"
        name="url"
        required
        placeholder="https://example.com"
        className="field rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] font-normal"
      />
    </label>
  );
}
