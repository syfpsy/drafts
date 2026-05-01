import { documents, shares, spaces } from "@/lib/data/mock-data";
import type { Document } from "@/lib/types/domain";

export function getDocuments() {
  return [...documents].sort(
    (a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}

export function getDocumentById(documentId: string) {
  return documents.find((document) => document.id === documentId) ?? null;
}

export function getDocumentsBySpace(spaceId: string) {
  return getDocuments().filter((document) => document.spaceId === spaceId);
}

export function getFavoriteDocuments(limit?: number) {
  const favorites = getDocuments().filter((document) => document.isFavorite);
  return typeof limit === "number" ? favorites.slice(0, limit) : favorites;
}

export function getRecentDocuments(limit = 6) {
  return getDocuments().slice(0, limit);
}

export function getChildDocuments(parentId: string) {
  return getDocuments().filter((document) => document.parentId === parentId);
}

export function getDocumentSpace(document: Document) {
  return spaces.find((space) => space.id === document.spaceId) ?? null;
}

export function getPublishedDocumentBySlug(slug: string) {
  const share = shares.find((item) => item.slug === slug);
  if (!share) {
    return null;
  }

  const document = documents.find((item) => item.id === share.documentId);
  return document && document.isPublished ? document : null;
}

export function searchDocuments(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return getDocuments();
  }

  return getDocuments().filter((document) => {
    const space = getDocumentSpace(document);
    return [document.title, document.excerpt, space?.name]
      .filter(Boolean)
      .some((value) => value!.toLowerCase().includes(normalized));
  });
}
