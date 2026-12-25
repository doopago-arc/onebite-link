"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { folderStore } from "./folderStore";
import { linkStore } from "./linkStore";

export async function createFolder(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();

  if (!name || name.length > 20) {
    return;
  }

  folderStore.push({ id: crypto.randomUUID(), name });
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
