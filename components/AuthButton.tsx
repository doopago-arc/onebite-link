export default function AuthButton({
  disabled,
  children,
}: {
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="button-primary cursor-pointer rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-[var(--on-accent)]"
    >
      {children}
    </button>
  );
}
