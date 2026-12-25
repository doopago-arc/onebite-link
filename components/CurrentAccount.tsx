import { io } from "next/cache";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import AccountWatcher from "./AccountWatcher";

// 화면을 그릴 때 사용한 계정을 AccountWatcher에 알려줌
export default async function CurrentAccount() {
  const cookieStore = await cookies();
  await io();
  const supabase = createClient(cookieStore);
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims.sub;

  return userId ? <AccountWatcher userId={userId} /> : null;
}
