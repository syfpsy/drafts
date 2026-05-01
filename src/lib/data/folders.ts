import { spaces } from "@/lib/data/mock-data";

export function getFolders() {
  return [...spaces].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getFolderById(folderId: string) {
  return spaces.find((folder) => folder.id === folderId) ?? null;
}
