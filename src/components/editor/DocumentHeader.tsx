"use client";

import { Button } from "@heroui/react";
import { Navbar } from "@heroui-pro/react/navbar";
import { useRouter } from "next/navigation";

import { IconView } from "@/components/shared/icon-map";
import { useWorkspaceStore } from "@/lib/state/workspace-store";
import type { Document, Space } from "@/lib/types/domain";

type DocumentHeaderProps = {
  document: Document;
  space: Space | null;
};

export function DocumentHeader({ document, space }: DocumentHeaderProps) {
  const router = useRouter();
  const updateDocument = useWorkspaceStore((state) => state.updateDocument);

  return (
    <Navbar
      position="sticky"
      maxWidth="full"
      size="sm"
      navigate={(href) => router.push(href)}
      className="z-20 border-b border-separator/60"
    >
      <Navbar.Header>
        <Navbar.Content className="flex min-w-0 flex-1 items-center gap-1">
          <Navbar.Item href="/app" className="text-muted">
            Pages
          </Navbar.Item>
          <IconView
            name="ChevronRight"
            className="size-3.5 shrink-0 text-muted"
            aria-hidden
          />
          {space ? (
            <Navbar.Item
              href={`/app/space/${space.id}`}
              className="min-w-0 truncate text-muted"
            >
              {space.name}
            </Navbar.Item>
          ) : null}
        </Navbar.Content>
        <Navbar.Spacer />
        <Navbar.Content className="flex shrink-0 items-center gap-2">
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
        </Navbar.Content>
      </Navbar.Header>
    </Navbar>
  );
}
