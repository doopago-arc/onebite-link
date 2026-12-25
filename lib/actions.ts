"use server";

import { refresh } from "next/cache";
import { folderStore } from "./folderStore";

export async function createFolder(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();

  if (!name || name.length > 20) {
    return;
  }

  folderStore.push({ id: crypto.randomUUID(), name });
  refresh();
}
