export default function AuthButton({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      className="button-primary cursor-pointer rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-[var(--on-accent)]"
    >
      {children}
    </button>
  );
}
