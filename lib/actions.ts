"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { getFolders } from "./folders";
import { getOpenGraph, InvalidUrlError } from "./openGraph";

// 올바르지 않은 이름이면 null
function parseName(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();

  return name && name.length <= 20 ? name : null;
}

export async function createFolder(formData: FormData) {
  const name = parseName(formData);

  if (!name) {
    return;
  }

  const supabase = createClient(await cookies());
  const { error } = await supabase.from("folders").insert({ name });

  if (error) {
    throw new Error(`폴더를 추가하지 못했습니다: ${error.message}`);
  }

  refresh();
}

export async function renameFolder(folderId: string, formData: FormData) {
  const name = parseName(formData);

  if (!name) {
    return;
  }

  const supabase = createClient(await cookies());
  const { error } = await supabase
    .from("folders")
    .update({ name })
    .eq("id", folderId);

  if (error) {
    throw new Error(`폴더 이름을 수정하지 못했습니다: ${error.message}`);
  }

  refresh();
}

export async function deleteFolder(folderId: string, redirectHome: boolean) {
  const supabase = createClient(await cookies());
  const { error } = await supabase.from("folders").delete().eq("id", folderId);

  if (error) {
    throw new Error(`폴더를 삭제하지 못했습니다: ${error.message}`);
  }

  refresh();

  if (redirectHome) {
    redirect("/", "replace");
  }
}

// 저장에 실패하면 오류 메시지를 반환하고, 성공하면 폴더 페이지로 이동
export async function createLink(_: string | null, formData: FormData) {
  const url = String(formData.get("url") ?? "");
  const folderId = String(formData.get("folderId") ?? "");
  const hasFolder = async () =>
    (await getFolders()).some((folder) => folder.id === folderId);

  if (!(await hasFolder())) {
    return "폴더를 선택해 주세요.";
  }

  let openGraph;

  try {
    openGraph = await getOpenGraph(url);
  } catch (error) {
    if (error instanceof InvalidUrlError) {
      return error.message;
    }

    throw error;
  }

  // 정보를 가져오는 동안 폴더가 삭제되었을 수 있음
  if (!(await hasFolder())) {
    return "삭제된 폴더입니다. 다른 폴더를 선택해 주세요.";
  }

  const supabase = createClient(await cookies());
  const { error } = await supabase.from("links").insert({
    folder_id: folderId,
    url: openGraph.url,
    title: openGraph.title,
    description: openGraph.description,
    thumbnail_url: openGraph.thumbnail || null,
  });

  if (error) {
    throw new Error(`링크를 저장하지 못했습니다: ${error.message}`);
  }

  refresh();
  redirect(`/folder/${folderId}`);
}

export async function deleteLink(linkId: string) {
  const supabase = createClient(await cookies());
  const { error } = await supabase.from("links").delete().eq("id", linkId);

  if (error) {
    throw new Error(`링크를 삭제하지 못했습니다: ${error.message}`);
  }

  // 이미 삭제된 링크라도 화면에서 지워지도록 항상 갱신
  refresh();
}

export async function updateLink(linkId: string, formData: FormData) {
  const folderId = String(formData.get("folderId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const folders = await getFolders();
  const hasFolder = folders.some((folder) => folder.id === folderId);

  if (hasFolder && title) {
    const supabase = createClient(await cookies());
    // 주소와 썸네일은 수정하지 않음
    const { error } = await supabase
      .from("links")
      .update({ folder_id: folderId, title, description })
      .eq("id", linkId);

    if (error) {
      throw new Error(`링크를 수정하지 못했습니다: ${error.message}`);
    }
  }

  refresh();
}

const signUpErrorMessages: Record<string, string> = {
  user_already_exists: "이미 가입된 이메일입니다.",
  email_exists: "이미 가입된 이메일입니다.",
  email_address_invalid: "사용할 수 없는 이메일 주소입니다.",
  validation_failed: "이메일 형식을 확인해 주세요.",
  weak_password:
    "비밀번호가 너무 짧거나 단순합니다. 6자 이상으로 입력해 주세요.",
  signup_disabled: "지금은 회원가입을 할 수 없습니다.",
  email_provider_disabled: "지금은 회원가입을 할 수 없습니다.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  over_email_send_rate_limit:
    "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};

// 가입에 실패하면 오류 알림을 반환하고, 성공하면 인덱스 페이지로 이동
export async function signUp(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (password !== String(formData.get("passwordConfirm") ?? "")) {
    return { message: "비밀번호가 일치하지 않습니다." };
  }

  const supabase = createClient(await cookies());
  const { error } = await supabase.auth.signUp({ email, password });

  if (error) {
    return {
      message:
        signUpErrorMessages[error.code ?? ""] ??
        "회원가입에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  redirect("/", "replace");
}

const signInErrorMessages: Record<string, string> = {
  invalid_credentials: "이메일 또는 비밀번호가 올바르지 않습니다.",
  email_not_confirmed: "이메일 인증을 먼저 완료해 주세요.",
  validation_failed: "이메일 형식을 확인해 주세요.",
  user_banned: "이용이 제한된 계정입니다.",
  email_provider_disabled: "지금은 로그인할 수 없습니다.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};

// 로그인에 실패하면 오류 알림을 반환하고, 성공하면 인덱스 페이지로 이동
export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const supabase = createClient(await cookies());
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return {
      message:
        signInErrorMessages[error.code ?? ""] ??
        "로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  redirect("/", "replace");
}

export async function signOut() {
  const supabase = createClient(await cookies());
  // 다른 기기의 로그인은 유지하고 현재 세션만 종료
  const { error } = await supabase.auth.signOut({ scope: "local" });

  if (error) {
    throw new Error(`로그아웃하지 못했습니다: ${error.message}`);
  }

  redirect("/login", "replace");
}
