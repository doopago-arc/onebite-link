"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { folderStore } from "./folderStore";
import { linkStore } from "./linkStore";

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

  folderStore.push({ id: crypto.randomUUID(), name });
  refresh();
}

export async function renameFolder(folderId: string, formData: FormData) {
  const name = parseName(formData);
  const index = folderStore.findIndex((folder) => folder.id === folderId);

  if (!name || index === -1) {
    return;
  }

  folderStore[index] = { ...folderStore[index], name };
  refresh();
}

export async function deleteFolder(folderId: string, redirectHome: boolean) {
  const index = folderStore.findIndex((folder) => folder.id === folderId);

  if (index === -1) {
    return;
  }

  folderStore.splice(index, 1);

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
