"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo } from "react";

import { DocumentEditor } from "@/components/editor/DocumentEditor";
import { getDocumentById, getDocumentSpace } from "@/lib/data/documents";
import {
  useWorkspaceHydrated,
  useWorkspaceStore,
} from "@/lib/state/workspace-store";

export function DocumentPageClient() {
  const params = useParams();
  const docId = String(params.docId ?? "");
  const hydrated = useWorkspaceHydrated();
  const storeDocuments = useWorkspaceStore((state) => state.documents);

  const document = useMemo(() => {
    const fromStore = storeDocuments.find((doc) => doc.id === docId);
    return fromStore ?? getDocumentById(docId);
  }, [docId, storeDocuments]);

  const seedOnlyMissing =
    !getDocumentById(docId) && !storeDocuments.some((doc) => doc.id === docId);

  if (!hydrated && seedOnlyMissing) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-5 text-sm text-muted">
        Loading page…
      </div>
    );
  }

  if (hydrated && !document) {
    return (
      <div className="mx-auto max-w-lg px-5 py-20 text-center">
        <h1 className="text-lg font-semibold text-foreground">Page not found</h1>
        <p className="mt-2 text-sm text-muted">
          This page does not exist in your workspace.
        </p>
        <Link
          href="/app"
          className="mt-6 inline-flex rounded-[var(--field-radius)] bg-accent px-4 py-2 text-sm font-medium text-accent-foreground no-underline"
        >
          Back to pages
        </Link>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-5 text-sm text-muted">
        Loading page…
      </div>
    );
  }

  return (
    <DocumentEditor
      key={document.id}
      document={document}
      space={getDocumentSpace(document)}
    />
  );
}
