import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// 로그인한 사용자만 접근할 수 있는 페이지: 인덱스, 폴더별, 새 링크
const isProtectedPath = (pathname: string) =>
  pathname === "/" || pathname === "/new" || pathname.startsWith("/folder/");

export const updateSession = async (request: NextRequest) => {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl!, supabaseKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options),
        );
        // 인증 쿠키가 담긴 응답은 CDN 등에 캐시되면 안 됩니다.
        Object.entries(headers).forEach(([key, value]) =>
          supabaseResponse.headers.set(key, value),
        );
      },
    },
  });

  // 이 호출이 있어야 만료된 세션이 갱신됩니다.
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims && isProtectedPath(request.nextUrl.pathname)) {
    const redirectResponse = NextResponse.redirect(
      new URL("/login", request.url),
    );

    // 세션을 갱신하거나 지운 쿠키와 캐시 방지 헤더는 리다이렉트에도 실어야 합니다.
    supabaseResponse.cookies
      .getAll()
      .forEach((cookie) => redirectResponse.cookies.set(cookie));
    ["cache-control", "expires", "pragma"].forEach((name) => {
      const value = supabaseResponse.headers.get(name);
      if (value) redirectResponse.headers.set(name, value);
    });

    return redirectResponse;
  }

  return supabaseResponse;
};
