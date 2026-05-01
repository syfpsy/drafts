"use client";

import { Button } from "@heroui/react";
import Link from "next/link";

import { IconView } from "@/components/shared/icon-map";
import { useWorkspaceStore } from "@/lib/state/workspace-store";
import type { Document, Space } from "@/lib/types/domain";

type DocumentHeaderProps = {
  document: Document;
  space: Space | null;
};

export function DocumentHeader({ document, space }: DocumentHeaderProps) {
  const updateDocument = useWorkspaceStore((state) => state.updateDocument);

  return (
    <header className="sticky top-0 z-20 border-b border-separator/60 bg-background/82 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 lg:px-8">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm text-muted">
            <Link href="/app" className="no-underline hover:text-foreground">
              Pages
            </Link>
            <IconView name="ChevronRight" className="size-3.5" />
            {space ? (
              <Link
                href={`/app/space/${space.id}`}
                className="truncate no-underline hover:text-foreground"
              >
                {space.name}
              </Link>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onPress={() =>
              updateDocument(document.id, {
                isFavorite: !document.isFavorite,
              })
            }
          >
            <IconView
              name={document.isFavorite ? "StarFill" : "Star"}
              className="size-4"
            />
            {document.isFavorite ? "Favorited" : "Favorite"}
          </Button>
          <Button variant="outline" size="sm">
            <IconView name="Share2" className="size-4" />
            Share
          </Button>
        </div>
      </div>
    </header>
  );
}
