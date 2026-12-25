import type { Metadata } from "next";
import "./globals.css";

// 파비콘은 app/favicon.ico 파일이 자동으로 적용됨
export const metadata: Metadata = {
  title: {
    default: "한입 링크",
    // 하위 페이지의 제목 뒤에 서비스 이름을 붙임
    template: "%s | 한입 링크",
  },
  description: "자주 보는 링크를 폴더로 정리하는 북마크 서비스",
  // og:title과 og:description은 각 페이지의 title, description을 따라감
  openGraph: {
    type: "website",
    siteName: "한입 링크",
    locale: "ko_KR",
    images: [
      { url: "/thumbnail.png", width: 2400, height: 1260, alt: "한입 링크" },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
