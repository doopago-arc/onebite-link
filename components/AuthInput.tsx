type Props = React.ComponentProps<"input"> & {
  label: string;
};

export default function AuthInput({ label, ...props }: Props) {
  return (
    <label className="flex flex-col gap-2 text-[14px] font-semibold">
      {label}
      <input
        {...props}
        required
        className="field rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] font-normal"
      />
    </label>
  );
}
