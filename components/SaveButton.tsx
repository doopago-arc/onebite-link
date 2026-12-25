export default function SaveButton({
  disabled,
  children = "저장",
}: {
  disabled?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="button-primary cursor-pointer self-start rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-[var(--on-accent)]"
    >
      {children}
    </button>
  );
}
