"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { getFolders } from "./folders";
import { linkStore } from "./linkStore";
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

  for (let i = linkStore.length - 1; i >= 0; i--) {
    if (linkStore[i].folderId === folderId) {
      linkStore.splice(i, 1);
    }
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
  const index = linkStore.findIndex((link) => link.id === linkId);

  if (index !== -1) {
    linkStore.splice(index, 1);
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
