"use client";

import { EmptyState } from "@heroui-pro/react/empty-state";

import { DocumentCard } from "@/components/documents/DocumentCard";
import { IconView } from "@/components/shared/icon-map";
import type { Document } from "@/lib/types/domain";

type DocumentListProps = {
  documents: Document[];
  variant?: "grid" | "list";
};

export function DocumentList({
  documents,
  variant = "list",
}: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <EmptyState size="sm">
        <EmptyState.Media variant="icon">
          <IconView name="FileText" className="size-5" />
        </EmptyState.Media>
        <EmptyState.Title>No pages yet</EmptyState.Title>
        <EmptyState.Description>
          Pages will appear here after they are added to this folder.
        </EmptyState.Description>
      </EmptyState>
    );
  }

  return (
    <div
      className={
        variant === "grid"
          ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
          : "grid gap-2"
      }
    >
      {documents.map((document) => (
        <DocumentCard key={document.id} document={document} />
      ))}
    </div>
  );
}
