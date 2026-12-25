"use client";

import { useFormStatus } from "react-dom";
import { signOut } from "@/lib/actions";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="nav-item w-full cursor-pointer rounded-[10px] px-3 py-2 text-left text-[14px] whitespace-nowrap text-[var(--text-sub)]"
    >
      {pending ? "로그아웃 중…" : "로그아웃"}
    </button>
  );
}

export default function LogoutButton() {
  return (
    <form action={signOut} className="shrink-0">
      <SubmitButton />
    </form>
  );
}
