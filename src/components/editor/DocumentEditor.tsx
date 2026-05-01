"use client";

import { Avatar, Chip } from "@heroui/react";
import { Widget } from "@heroui-pro/react/widget";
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
          <Avatar size="md" className="bg-default text-foreground">
            <Avatar.Fallback>
              <IconView name={doc.icon} className="size-5" />
            </Avatar.Fallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">
              {space?.name ?? "Folder"}
            </p>
            <Chip size="sm" variant="soft" color="default" className="mt-1">
              <Chip.Label>Rich text page</Chip.Label>
            </Chip>
          </div>
        </div>

        <input
          value={title}
          onChange={(event) => handleTitleChange(event.target.value)}
          aria-label="Page title"
          className="w-full bg-transparent text-3xl font-semibold tracking-normal text-foreground outline-none md:text-4xl"
        />

        <Widget className="mt-8 shadow-surface">
          <Widget.Content className="px-5 py-7 md:px-9 md:py-9">
            <EditorCanvas
              documentId={doc.id}
              content={doc.contentJson}
              onDebouncedSave={handleDebouncedSave}
            />
          </Widget.Content>
        </Widget>
      </article>
    </div>
  );
}
