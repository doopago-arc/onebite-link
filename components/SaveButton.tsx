export default function SaveButton({ disabled }: { disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="button-primary cursor-pointer self-start rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-[var(--on-accent)]"
    >
      저장
    </button>
  );
}
