"use client";

import { DocumentList } from "@/components/documents/DocumentList";
import { FolderCard } from "@/components/documents/FolderCard";
import { PageHeader } from "@/components/shared/PageHeader";
import { getFolders } from "@/lib/data/folders";
import { sortedDocuments, useWorkspaceStore } from "@/lib/state/workspace-store";

export function WorkspaceHome() {
  const documents = useWorkspaceStore((state) => state.documents);
  const pages = sortedDocuments(documents);
  const folders = getFolders();

  return (
    <div className="px-5 py-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <PageHeader
          eyebrow="Workspace"
          title="Pages"
          description="Folders and rich text pages in this workspace."
        />

        <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {folders.map((folder) => (
            <FolderCard key={folder.id} folder={folder} />
          ))}
        </section>

        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">All pages</h2>
            <span className="text-sm text-muted">{pages.length} pages</span>
          </div>
          <DocumentList documents={pages} />
        </section>
      </div>
    </div>
  );
}
