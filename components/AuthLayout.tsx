// 로그인·회원가입 페이지는 헤더와 사이드바 없이 가운데에 폼만 보여줌
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1 px-6 pt-14 pb-14">
      <div className="mx-auto flex max-w-[360px] flex-col gap-12">
        <h1 className="text-center text-[40px] leading-[1.1] font-semibold tracking-[-0.5px]">
          한입 링크
        </h1>
        {children}
      </div>
    </main>
  );
}
