"use client";

import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";

import { DocumentList } from "@/components/documents/DocumentList";
import { PageHeader } from "@/components/shared/PageHeader";
import { IconView } from "@/components/shared/icon-map";
import type { Space } from "@/lib/types/domain";
import { sortedDocuments, useWorkspaceStore } from "@/lib/state/workspace-store";

type FolderWorkspaceProps = {
  folder: Space;
};

export function FolderWorkspace({ folder }: FolderWorkspaceProps) {
  const router = useRouter();
  const createDocumentInSpace = useWorkspaceStore(
    (state) => state.createDocumentInSpace,
  );
  const documents = useWorkspaceStore((state) => state.documents);
  const pages = sortedDocuments(
    documents.filter((document) => document.spaceId === folder.id),
  );

  return (
    <div className="px-5 py-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <PageHeader
          eyebrow="Folder"
          title={folder.name}
          description={folder.description}
        />

        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <h2 className="text-lg font-semibold text-foreground">Pages</h2>
              <span className="text-sm text-muted">{pages.length} pages</span>
            </div>
            <Button
              size="sm"
              variant="outline"
              onPress={() => {
                const created = createDocumentInSpace(folder.id);
                router.push(`/app/doc/${created.id}`);
              }}
            >
              <IconView name="Plus" className="size-4" />
              New page
            </Button>
          </div>
          <DocumentList documents={pages} />
        </section>
      </div>
    </div>
  );
}
