export type Folder = {
  id: string;
  name: string;
};

export type Link = {
  id: string;
  folderId: string;
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
};

// UI 확인용 임시 데이터
export const folders: Folder[] = [
  { id: "frontend", name: "프론트엔드" },
  { id: "design", name: "디자인" },
  { id: "reading", name: "읽을거리" },
];

export const links: Link[] = [
  {
    id: "1",
    folderId: "frontend",
    title: "Next.js 공식 문서",
    description: "React 기반 풀스택 프레임워크 Next.js의 가이드와 API 레퍼런스",
    url: "https://nextjs.org/docs",
  },
  {
    id: "2",
    folderId: "frontend",
    title: "React",
    description: "웹과 네이티브 사용자 인터페이스를 위한 라이브러리",
    url: "https://ko.react.dev",
  },
  {
    id: "3",
    folderId: "frontend",
    title: "Tailwind CSS",
    description: "유틸리티 클래스로 빠르게 스타일을 작성하는 CSS 프레임워크",
    url: "https://tailwindcss.com",
  },
  {
    id: "4",
    folderId: "design",
    title: "Figma",
    description: "팀이 함께 사용하는 인터페이스 디자인 도구",
    url: "https://www.figma.com",
  },
  {
    id: "5",
    folderId: "design",
    title: "Dribbble",
    description: "디자이너들의 작업물에서 영감을 얻을 수 있는 커뮤니티",
    url: "https://dribbble.com",
  },
  {
    id: "6",
    folderId: "reading",
    title: "MDN Web Docs",
    description: "HTML, CSS, JavaScript 등 웹 기술 문서 모음",
    url: "https://developer.mozilla.org/ko/",
  },
];
