"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { documents as seedDocuments, workspace } from "@/lib/data/mock-data";
import type { Document, TiptapDocument } from "@/lib/types/domain";
import { emptyTiptapDocument, excerptFromTiptap } from "@/lib/utils/tiptap";

const STORAGE_KEY = "nxyz-craft-workspace";
const STORAGE_VERSION = 1;

const memoryStorage: Pick<Storage, "getItem" | "setItem" | "removeItem"> = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

function cloneDocuments(docs: Document[]): Document[] {
  return structuredClone(docs);
}

type WorkspaceState = {
  documents: Document[];
  updateDocument: (id: string, partial: Partial<Document>) => void;
  setDocumentContent: (id: string, contentJson: TiptapDocument) => void;
  createDocumentInSpace: (spaceId: string, title?: string) => Document;
};

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      documents: cloneDocuments(seedDocuments),

      updateDocument: (id, partial) => {
        const now = new Date().toISOString();
        set((state) => ({
          documents: state.documents.map((doc) =>
            doc.id === id
              ? {
                  ...doc,
                  ...partial,
                  updatedAt: now,
                }
              : doc,
          ),
        }));
      },

      setDocumentContent: (id, contentJson) => {
        const now = new Date().toISOString();
        const excerpt = excerptFromTiptap(contentJson);
        set((state) => ({
          documents: state.documents.map((doc) =>
            doc.id === id
              ? {
                  ...doc,
                  contentJson,
                  excerpt: excerpt || doc.excerpt,
                  updatedAt: now,
                }
              : doc,
          ),
        }));
      },

      createDocumentInSpace: (spaceId, title = "Untitled page") => {
        const now = new Date().toISOString();
        const id = `doc_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
        const newDoc: Document = {
          id,
          workspaceId: workspace.id,
          spaceId,
          parentId: null,
          title,
          icon: "FileText",
          coverUrl:
            "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1600&q=60",
          excerpt: "",
          contentJson: structuredClone(emptyTiptapDocument),
          isFavorite: false,
          isPublished: false,
          publicSlug: null,
          updatedAt: now,
          createdAt: now,
        };
        set((state) => ({
          documents: [newDoc, ...state.documents],
        }));
        return newDoc;
      },
    }),
    {
      name: STORAGE_KEY,
      version: STORAGE_VERSION,
      partialize: (state) => ({ documents: state.documents }),
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? window.localStorage : memoryStorage,
      ),
      skipHydration: true,
    },
  ),
);

function subscribeWorkspaceHydration(onStoreChange: () => void): () => void {
  if (useWorkspaceStore.persist.hasHydrated()) {
    return () => {};
  }
  return useWorkspaceStore.persist.onFinishHydration(onStoreChange);
}

export function useWorkspaceHydrated(): boolean {
  return useSyncExternalStore(
    subscribeWorkspaceHydration,
    () => useWorkspaceStore.persist.hasHydrated(),
    () => false,
  );
}

export function sortedDocuments(documents: Document[]): Document[] {
  return [...documents].sort(
    (a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}
