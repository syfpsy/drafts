"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { DocumentHeader } from "@/components/editor/DocumentHeader";
import { EditorCanvas } from "@/components/editor/EditorCanvas";
import { IconView } from "@/components/shared/icon-map";
import { useWorkspaceStore } from "@/lib/state/workspace-store";
import type { Document, Space, TiptapDocument } from "@/lib/types/domain";

type DocumentEditorProps = {
  document: Document;
  space: Space | null;
};

export function DocumentEditor({ document, space }: DocumentEditorProps) {
  const stored = useWorkspaceStore((state) =>
    state.documents.find((entry) => entry.id === document.id),
  );
  const doc = stored ?? document;
  const updateDocument = useWorkspaceStore((state) => state.updateDocument);
  const setDocumentContent = useWorkspaceStore(
    (state) => state.setDocumentContent,
  );

  const [title, setTitle] = useState(doc.title);
  const titleSaveRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    return () => {
      if (titleSaveRef.current) {
        clearTimeout(titleSaveRef.current);
      }
    };
  }, []);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (titleSaveRef.current) {
      clearTimeout(titleSaveRef.current);
    }
    titleSaveRef.current = setTimeout(() => {
      const next = value.trim() || "Untitled page";
      updateDocument(doc.id, { title: next });
    }, 450);
  };

  const handleDebouncedSave = useCallback(
    (json: TiptapDocument) => {
      setDocumentContent(doc.id, json);
    },
    [doc.id, setDocumentContent],
  );

  return (
    <div className="min-h-screen bg-background">
      <DocumentHeader document={doc} space={space} />

      <article className="mx-auto max-w-[820px] px-5 py-8 lg:px-10">
        <div className="mb-7 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-[calc(var(--radius)*2)] bg-default text-foreground">
            <IconView name={doc.icon} className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm text-muted">{space?.name ?? "Folder"}</p>
            <p className="truncate text-xs text-muted">Rich text page</p>
          </div>
        </div>

        <input
          value={title}
          onChange={(event) => handleTitleChange(event.target.value)}
          aria-label="Page title"
          className="w-full bg-transparent text-3xl font-semibold tracking-normal text-foreground outline-none md:text-4xl"
        />

        <div className="mt-8 rounded-[calc(var(--radius)*2)] border border-border bg-surface px-5 py-7 shadow-surface md:px-9 md:py-9">
          <EditorCanvas
            documentId={doc.id}
            content={doc.contentJson}
            onDebouncedSave={handleDebouncedSave}
          />
        </div>
      </article>
    </div>
  );
}
