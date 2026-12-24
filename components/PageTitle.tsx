export default function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-[40px] leading-[1.1] font-semibold tracking-[-0.5px]">
      {children}
    </h1>
  );
}
